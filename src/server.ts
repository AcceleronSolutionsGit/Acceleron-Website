import "./lib/error-capture";

import { AsyncLocalStorage } from "node:async_hooks";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { registerCspNonceProvider } from "./lib/csp-nonce";
import { applySecurityHeaders } from "./lib/security-headers";

const cspNonceStorage = new AsyncLocalStorage<string>();
registerCspNonceProvider(() => cspNonceStorage.getStore());

function createNonce(): string {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function isHttpsRequest(request: Request): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim().toLowerCase() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response, request?: Request): Promise<Response> {
  if (response.status < 500) return response;
  // If the client aborted the connection (e.g. user refreshed the page or navigated away),
  // don't treat it as a catastrophic SSR error
  if (request?.signal?.aborted) return response;

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  const captured = consumeLastCapturedError();
  // Don't log aborted client socket disconnects (ECONNRESET) as server errors
  if (captured && typeof captured === "object" && ("code" in captured || "message" in captured)) {
    const err = captured as { code?: string; message?: string };
    if (err.code === "ECONNRESET" || err.message === "aborted") {
      return response;
    }
  }

  console.error(captured ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const nonce = createNonce();
    const isHttps = isHttpsRequest(request);

    return cspNonceStorage.run(nonce, async () => {
      try {
        const handler = await getServerEntry();
        const rawResponse = await handler.fetch(request, env, ctx);
        const response = await normalizeCatastrophicSsrResponse(rawResponse, request);
        return applySecurityHeaders(response, { nonce, isHttps });
      } catch (error) {
        if (request.signal?.aborted) {
          return new Response(null, { status: 499 });
        }
        console.error(error);
        const errorResponse = new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
        return applySecurityHeaders(errorResponse, { nonce, isHttps });
      }
    });
  },
};
