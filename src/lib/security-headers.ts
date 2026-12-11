export interface SecurityHeaderOptions {
  nonce?: string;
  isHttps?: boolean;
  reportOnly?: boolean;
}

/**
 * Builds a strict Content-Security-Policy header scoped to Acceleron Solutions' verified origins.
 */
export function buildContentSecurityPolicy({ nonce, isHttps = true }: SecurityHeaderOptions = {}): string {
  const nonceToken = nonce ? ` 'nonce-${nonce}'` : "";

  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    `script-src 'self'${nonceToken} https://www.googletagmanager.com https://*.googletagmanager.com https://waw.gallabox.com https://widget.gallabox.com https://cdn.quilljs.com`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.quilljs.com https://waw.gallabox.com https://widget.gallabox.com",
    "font-src 'self' https://fonts.gstatic.com https://waw.gallabox.com https://widget.gallabox.com data:",
    "img-src 'self' data: blob: https://images.unsplash.com https://upload.wikimedia.org https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://*.tile.openstreetmap.org https://*.gallabox.com https://www.googletagmanager.com https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://*.google.co.in",
    "media-src 'self' blob:",
    "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com https://*.gallabox.com wss://*.gallabox.com https://crm.zoho.in https://*.zoho.in",
    "frame-src 'self' https://crm.zoho.in https://*.zoho.in https://*.gallabox.com",
    "form-action 'self' https://crm.zoho.in https://*.zoho.in",
  ];

  if (isHttps) {
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
}

/**
 * Standard security headers applied to rendered HTML & server responses.
 */
export function getSecurityHeaders(options: SecurityHeaderOptions = {}): Record<string, string> {
  const cspHeaderName = options.reportOnly
    ? "Content-Security-Policy-Report-Only"
    : "Content-Security-Policy";

  const headers: Record<string, string> = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "SAMEORIGIN",
    [cspHeaderName]: buildContentSecurityPolicy(options),
  };

  if (options.isHttps) {
    headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains";
  }

  return headers;
}

/**
 * Clones a Fetch Response and ensures security headers are attached without dropping Set-Cookie.
 */
export function applySecurityHeaders(response: Response, options: SecurityHeaderOptions = {}): Response {
  const headers = new Headers(response.headers);
  const securityHeaders = getSecurityHeaders(options);

  for (const [key, value] of Object.entries(securityHeaders)) {
    headers.set(key, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
