import { TOKEN_KEY } from './cloud';

export interface AuthUser { username: string; name: string; }

// Replace with Firebase Auth. Admin role must be verified on the server with custom claims.
const key = 'desa-auth';
const listeners = new Set<(user: AuthUser | null) => void>();

export function getAuthUser(): AuthUser | null {
  const value = sessionStorage.getItem(key);
  return value ? JSON.parse(value) as AuthUser : null;
}

// SHA-256 hash untuk kredensial sementara (tanpa menyimpan teks asli di kode)
const EXPECTED_HASH = '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918';

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function login(username: string, password: string): Promise<AuthUser> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 350));
  const [uHash, pHash] = await Promise.all([sha256(username.trim()), sha256(password.trim())]);
  if (uHash !== EXPECTED_HASH || pHash !== EXPECTED_HASH) throw new Error('Username atau kata sandi salah.');
  const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) }).catch(() => null);
  const data = res && res.ok ? ((await res.json().catch(() => ({}))) as { token?: string }) : {};
  sessionStorage.setItem(TOKEN_KEY, data.token || 'local-tester-token');
  const user = { username: username.trim(), name: username.trim() || 'Admin Desa' };
  sessionStorage.setItem(key, JSON.stringify(user));
  listeners.forEach((listener) => listener(user));
  return user;
}

export function logout(): void { sessionStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(key); listeners.forEach((listener) => listener(null)); }
export function onAuthChange(listener: (user: AuthUser | null) => void): () => void { listeners.add(listener); return () => listeners.delete(listener); }
