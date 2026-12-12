import type { User } from './types';

export interface Session {
  accessToken: string;
  user: User;
}

const STORAGE_KEY = 'taskflow.session';

function isSession(value: unknown): value is Session {
  if (typeof value !== 'object' || value === null) return false;
  const { accessToken, user } = value as Record<string, unknown>;
  if (typeof accessToken !== 'string' || typeof user !== 'object' || user === null) return false;
  const { id, name, email } = user as Record<string, unknown>;
  return typeof id === 'number' && typeof name === 'string' && typeof email === 'string';
}


export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY);
}