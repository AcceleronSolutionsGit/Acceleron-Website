type NonceProvider = () => string | undefined;

let serverNonceProvider: NonceProvider | undefined;

/**
 * Registers the per-request SSR nonce lookup callback from server entry.
 * Keeping this callback-based avoids pulling Node built-ins into client bundles.
 */
export function registerCspNonceProvider(provider: NonceProvider): void {
  serverNonceProvider = provider;
}

/**
 * Returns the active request's CSP nonce during SSR, or undefined in the browser.
 */
export function getCspNonce(): string | undefined {
  if (typeof window !== "undefined") return undefined;
  return serverNonceProvider?.();
}
