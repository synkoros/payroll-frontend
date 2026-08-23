const SESSION_KEY = 'payroll_admin_session';

export const ADMIN_USER = {
  username: 'admin',
  password: '@dmin123',
  name: 'Administrator',
  role: 'Super Admin',
  initials: 'AD',
};

export interface Session {
  username: string;
  name: string;
  role: string;
  initials: string;
  loginAt: string;
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function login(username: string, password: string): Session | null {
  if (username.trim() !== ADMIN_USER.username || password !== ADMIN_USER.password) return null;

  const session: Session = {
    username: ADMIN_USER.username,
    name: ADMIN_USER.name,
    role: ADMIN_USER.role,
    initials: ADMIN_USER.initials,
    loginAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
}
