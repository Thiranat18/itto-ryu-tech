import { createHmac, timingSafeEqual } from 'node:crypto';

// Each purpose signs differently, so one kind of link can never be used as another.
type Purpose = 'confirm' | 'download' | 'unsubscribe';

/** Keyed hash with TOKEN_SECRET. */
export function hmac(text: string) {
  const secret = process.env.TOKEN_SECRET ?? '';
  if (secret.length < 32) throw new Error('TOKEN_SECRET must be at least 32 characters');
  return createHmac('sha256', secret).update(text).digest('base64url');
}

/** A signed token for a random id. Without `seconds` it never expires. */
export function sign(purpose: Purpose, id: string, seconds?: number) {
  const body = `${id}.${seconds ? Math.floor(Date.now() / 1000) + seconds : 0}`;
  return `${body}.${hmac(`${purpose}.${body}`)}`;
}

/** The token's id and whether it has expired, or null when it was not signed by us for this purpose. */
export function verify(purpose: Purpose, token: unknown) {
  if (typeof token !== 'string') return null;
  const [id, exp, mac, ...rest] = token.split('.');
  if (!id || !exp || !mac || rest.length) return null;
  const given = Buffer.from(mac);
  const expected = Buffer.from(hmac(`${purpose}.${id}.${exp}`));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return { id, expired: exp !== '0' && Number(exp) * 1000 < Date.now() };
}
