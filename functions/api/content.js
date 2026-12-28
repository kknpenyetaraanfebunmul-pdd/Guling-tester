import { isAdmin } from '../_auth.js';

export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare('SELECT key, value FROM site_content').all();
  return Response.json(results, { headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPut({ request, env }) {
  if (!(await isAdmin(request, env))) return Response.json({ error: 'Sesi habis, silakan login ulang.' }, { status: 401 });
  const { key, value } = await request.json().catch(() => ({}));
  if (typeof key !== 'string' || !/^(desa-|umkm_)/.test(key) || value === undefined) return Response.json({ error: 'Data tidak valid.' }, { status: 400 });
  await env.DB.prepare('INSERT INTO site_content (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = ?2').bind(key, JSON.stringify(value)).run();
  return Response.json({ ok: true });
}
