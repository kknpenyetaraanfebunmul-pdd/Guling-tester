const enc = new TextEncoder();
export async function sign(text, secret) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export async function isAdmin(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const [exp, mac] = (request.headers.get('Authorization') || '').replace('Bearer ', '').split('.');
  return Number(exp) > Date.now() && mac === (await sign(exp, env.ADMIN_PASSWORD));
}
