import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import * as api from '@/api';
import { clearToken, getToken } from '@/api/token';
import type { Credentials, PlanId, SignUpPayload, User } from '@/types';
import { AuthContext, type AuthContextValue, type AuthStatus } from './AuthContext';

/**
 * Proveedor de sesión.
 *
 * Si hay un token guardado, se valida contra `/auth/me` al arrancar: así una
 * sesión caducada no deja al usuario en un estado "autenticado" falso.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setStatus('anonymous');
      return;
    }

    const controller = new AbortController();
    api
      .fetchSession(controller.signal)
      .then(({ user: current }) => {
        setUserState(current);
        setStatus('authenticated');
      })
      .catch(() => {
        clearToken();
        setUserState(null);
        setStatus('anonymous');
      });

    return () => controller.abort();
  }, []);

  const login = useCallback(async (credentials: Credentials) => {
    const session = await api.login(credentials);
    setUserState(session.user);
    setStatus('authenticated');
    return session.user;
  }, []);

  const register = useCallback(async (payload: SignUpPayload) => {
    const session = await api.register(payload);
    setUserState(session.user);
    setStatus('authenticated');
    return session.user;
  }, []);

  const logout = useCallback(async () => {
    await api.logout();
    setUserState(null);
    setStatus('anonymous');
  }, []);

  const setUser = useCallback((next: User) => {
    setUserState(next);
  }, []);

  const changePlan = useCallback(async (plan: PlanId) => {
    const { user: updated } = await api.changePlan(plan);
    setUserState(updated);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      isAuthenticated: status === 'authenticated' && Boolean(user),
      login,
      register,
      logout,
      setUser,
      changePlan,
    }),
    [status, user, login, register, logout, setUser, changePlan],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
