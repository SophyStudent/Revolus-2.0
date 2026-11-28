import { createHmac, timingSafeEqual } from 'crypto';

const TIMESTAMP_TOLERANCE_SECONDS = 300;

/**
 * Verifies Clerk/Svix webhook HMAC-SHA256 signatures and enforces a 5-minute replay window.
 */
export function verifyClerkWebhookSignature(
  rawBody: string,
  headers: {
    'svix-id': string;
    'svix-timestamp': string;
    'svix-signature': string;
  },
  secret: string
): boolean {
  const ts = Number(headers['svix-timestamp']);
  if (!Number.isFinite(ts)) return false;

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - ts) > TIMESTAMP_TOLERANCE_SECONDS) {
    return false;
  }

  const secretPart = secret.startsWith('whsec_') ? secret.slice(6) : secret;
  const key = Buffer.from(secretPart, 'base64');
  const signedContent = `${headers['svix-id']}.${headers['svix-timestamp']}.${rawBody}`;
  const expectedSig = createHmac('sha256', key).update(signedContent).digest();

  const signatures = headers['svix-signature'].split(' ');
  for (const entry of signatures) {
    const [version, sigB64] = entry.split(',');
    if (version !== 'v1' || !sigB64) continue;
    const provided = Buffer.from(sigB64, 'base64');
    if (provided.length === expectedSig.length && timingSafeEqual(provided, expectedSig)) {
      return true;
    }
  }
  return false;
}
