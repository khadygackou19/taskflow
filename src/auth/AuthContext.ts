import { createContext, use } from 'react';
import type { User } from '../api/types';

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);


export function useAuth(): AuthContextValue {
  const value = use(AuthContext);
  if (value === null) throw new Error('useAuth doit être utilisé dans <AuthProvider>.');
  return value;
}


export function useCurrentUser(): User {
  const { user } = useAuth();
  if (user === null) throw new Error('Aucun utilisateur connecté.');
  return user;
}