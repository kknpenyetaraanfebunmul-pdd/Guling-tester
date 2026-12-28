import { TOKEN_KEY } from './cloud';

export interface AuthUser { username: string; name: string; }

// Replace with Firebase Auth. Admin role must be verified on the server with custom claims.
const key = 'desa-auth';
const listeners = new Set<(user: AuthUser | null) => void>();

export function getAuthUser(): AuthUser | null {
  const value = sessionStorage.getItem(key);
  return value ? JSON.parse(value) as AuthUser : null;
}

export async function login(username: string, password: string): Promise<AuthUser> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 350));
  if (!username.trim() || !password.trim()) throw new Error('Username atau kata sandi salah.');
  const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) }).catch(() => null);
  const data = res ? ((await res.json().catch(() => ({}))) as { token?: string; error?: string }) : {};
  if (data.token) sessionStorage.setItem(TOKEN_KEY, data.token);
  else if (!import.meta.env.DEV) throw new Error(data.error || 'Server tidak bisa dihubungi.');
  const user = { username: username.trim(), name: username.trim() || 'Admin Desa' };
  sessionStorage.setItem(key, JSON.stringify(user));
  listeners.forEach((listener) => listener(user));
  return user;
}

export function logout(): void { sessionStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(key); listeners.forEach((listener) => listener(null)); }
export function onAuthChange(listener: (user: AuthUser | null) => void): () => void { listeners.add(listener); return () => listeners.delete(listener); }
