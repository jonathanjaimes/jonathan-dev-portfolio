import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Spinner } from '@/components/ui/States';
import { useAuth } from './useAuth';

/**
 * Guarda de ruta: sólo deja pasar a suscriptores con sesión válida.
 * Guarda el destino original para volver allí después del login.
 */
export function ProtectedRoute() {
  const { status, isAuthenticated } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-mist-400">
        <Spinner className="size-6 text-react-400" />
        <p className="text-sm">Comprobando tu sesión…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }

  return <Outlet />;
}
