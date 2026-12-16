import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import * as api from '@/api';
import { useAuth } from '@/features/auth/useAuth';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { demoAccounts } from '@/data/subscribers';
import { Field } from '@/components/ui/Field';
import { Spinner } from '@/components/ui/States';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  useDocumentTitle('Iniciar sesión');

  const { login, isAuthenticated, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocationState | null)?.from ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (status !== 'loading' && isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setGeneralError(null);
    setErrors({});

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (cause) {
      const error = api.toApiError(cause);
      setGeneralError(error.message);
      if (Array.isArray(error.details)) {
        const mapped: Record<string, string> = {};
        for (const detail of error.details as { field: string; message: string }[]) {
          mapped[detail.field] = detail.message;
        }
        setErrors(mapped);
      }
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemo(demoEmail: string, demoPassword: string) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setGeneralError(null);
    setErrors({});
  }

  return (
    <div className="shell grid min-h-[75vh] items-center gap-14 py-14 lg:grid-cols-2">
      <section>
        <p className="eyebrow">Área de suscriptores</p>
        <h1 className="mt-4 text-3xl sm:text-4xl">Entra a tu dashboard</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-mist-400">
          Desde aquí accedes a los cursos, las plantillas descargables, tus facturas y el contenido
          premium de tutoriales.
        </p>

        <div className="surface mt-8 p-6">
          <h2 className="text-sm font-semibold text-mist-100">Cuentas de demostración</h2>
          <p className="mt-1 text-xs text-mist-500">
            Elige una para rellenar el formulario. Cada una muestra un plan distinto y por tanto un
            nivel de acceso distinto.
          </p>
          <ul className="mt-4 space-y-2">
            {demoAccounts.map((account) => (
              <li key={account.id}>
                <button
                  type="button"
                  onClick={() => fillDemo(account.email, account.password)}
                  className="surface-hover flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm"
                >
                  <span>
                    <span className="block font-medium text-mist-100">{account.email}</span>
                    <span className="block text-xs text-mist-500">contraseña: {account.password}</span>
                  </span>
                  <span className="badge capitalize">{account.subscription.plan}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface p-7 sm:p-9">
        <h2 className="text-lg">Iniciar sesión</h2>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
          <Field
            id="login-email"
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
            placeholder="tu@correo.com"
          />

          <Field
            id="login-password"
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
            placeholder="••••••••"
          />

          {generalError && (
            <p
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
              role="alert"
            >
              {generalError}
            </p>
          )}

          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? (
              <>
                <Spinner /> Entrando…
              </>
            ) : (
              'Entrar'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-mist-400">
          ¿Aún no tienes cuenta?{' '}
          <Link to="/registro" className="link-underline">
            Créala gratis
          </Link>
        </p>
        <p className="mt-2 text-center text-sm text-mist-400">
          ¿Solo quieres ver el contenido público?{' '}
          <Link to="/tutoriales" className="link-underline">
            Ver tutoriales
          </Link>
        </p>
      </section>
    </div>
  );
}
