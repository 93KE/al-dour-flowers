import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const key = new TextEncoder().encode(process.env.SESSION_SECRET ?? 'development-only-change-this-secret-32chars');
export async function createSession(payload: { userId: string; role: string }) {
  const token = await new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('7d').sign(key);
  (await cookies()).set('aldour_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function readSession() {
  const token = (await cookies()).get('aldour_session')?.value;
  if (!token) return null;
  try { return (await jwtVerify(token, key)).payload as { userId: string; role: string }; }
  catch { return null; }
}
