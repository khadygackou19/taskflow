import { useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { login as loginRequest } from '../api/authApi';
import { UNAUTHORIZED_EVENT } from '../api/http';
import { clearSession, loadSession, saveSession } from '../api/session';
import { AuthContext, type AuthContextValue } from './AuthContext';
import { authReducer, initAuthState } from './authReducer';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
 
  const [state, dispatch] = useReducer(authReducer, undefined, () => initAuthState(loadSession()));

  const login = useCallback(async (email: string, password: string) => {
    const session = await loginRequest(email, password);
    saveSession(session);
    dispatch({ type: 'LOGIN_SUCCESS', user: session.user, accessToken: session.accessToken });
  }, []);

  const logout = useCallback(() => {
    clearSession();
    dispatch({ type: 'LOGOUT' });
  }, []);


  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, logout);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, logout);
  }, [logout]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: state.status === 'authenticated' ? state.user : null,
      isAuthenticated: state.status === 'authenticated',
      login,
      logout,
    }),
    [state, login, logout],
  );

  
  return <AuthContext value={value}>{children}</AuthContext>;
}