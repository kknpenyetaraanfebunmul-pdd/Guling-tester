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
  const user = { username: username.trim(), name: username.trim() || 'Admin Desa' };
  sessionStorage.setItem(key, JSON.stringify(user));
  listeners.forEach((listener) => listener(user));
  return user;
}

export function logout(): void { sessionStorage.removeItem(key); listeners.forEach((listener) => listener(null)); }
export function onAuthChange(listener: (user: AuthUser | null) => void): () => void { listeners.add(listener); return () => listeners.delete(listener); }
