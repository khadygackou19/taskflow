import { http } from './http';
import type { Session } from './session';


export function login(email: string, password: string): Promise<Session> {
  return http<Session>('/login', { method: 'POST', body: { email, password } });
}