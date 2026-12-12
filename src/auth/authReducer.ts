import type { User } from '../api/types';
import type { Session } from '../api/session';


export type AuthState =
  | { status: 'anonymous' }
  | { status: 'authenticated'; user: User; accessToken: string };

export type AuthAction =
  | { type: 'LOGIN_SUCCESS'; user: User; accessToken: string }
  | { type: 'LOGOUT' };

export const anonymousState: AuthState = { status: 'anonymous' };

export function initAuthState(session: Session | null): AuthState {
  if (session === null) return anonymousState;
  return { status: 'authenticated', user: session.user, accessToken: session.accessToken };
}


export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { status: 'authenticated', user: action.user, accessToken: action.accessToken };
    case 'LOGOUT':
      return state.status === 'anonymous' ? state : anonymousState;
  }
}