import { createContext } from 'react';
import type { Credentials, PlanId, SignUpPayload, User } from '@/types';

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

export interface AuthContextValue {
  status: AuthStatus;
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: Credentials) => Promise<User>;
  register: (payload: SignUpPayload) => Promise<User>;
  logout: () => Promise<void>;
  /** Reemplaza el usuario en memoria (tras un cambio de plan, por ejemplo). */
  setUser: (user: User) => void;
  changePlan: (plan: PlanId) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
