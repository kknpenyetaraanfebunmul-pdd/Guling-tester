import { sign } from '../_auth.js';

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) return Response.json({ error: 'ADMIN_PASSWORD belum diatur.' }, { status: 503 });
  const { password } = await request.json().catch(() => ({}));
  if (password !== env.ADMIN_PASSWORD) return Response.json({ error: 'Kata sandi salah.' }, { status: 401 });
  const exp = String(Date.now() + 12 * 3600 * 1000);
  return Response.json({ token: `${exp}.${await sign(exp, env.ADMIN_PASSWORD)}` });
}
