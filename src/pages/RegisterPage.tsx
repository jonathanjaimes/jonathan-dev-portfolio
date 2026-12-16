import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import * as api from '@/api';
import { useAuth } from '@/features/auth/useAuth';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAsync } from '@/hooks/useAsync';
import { Field } from '@/components/ui/Field';
import { Spinner } from '@/components/ui/States';
import { cx } from '@/lib/cx';
import type { PlanId } from '@/types';

export function RegisterPage() {
  useDocumentTitle('Crear cuenta');

  const { register, isAuthenticated, status } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const plans = useAsync((signal) => api.fetchPlans(signal), []);

  const initialPlan = (searchParams.get('plan') as PlanId | null) ?? 'pro';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [plan, setPlan] = useState<PlanId>(initialPlan);
  const [accept, setAccept] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (status !== 'loading' && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneralError(null);
    setErrors({});

    if (!accept) {
      setGeneralError('Debes aceptar las condiciones para crear la cuenta.');
      return;
    }

    setSubmitting(true);
    try {
      await register({ name, email, password, plan });
      navigate('/dashboard', { replace: true });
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

  return (
    <div className="shell grid min-h-[75vh] items-center gap-14 py-14 lg:grid-cols-2">
      <section>
        <p className="eyebrow">Empieza hoy</p>
        <h1 className="mt-4 text-3xl sm:text-4xl">Crea tu cuenta de suscriptor</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-mist-400">
          Elige plan, crea la cuenta y entra directamente al dashboard. Puedes cambiar de plan o
          cancelar en cualquier momento desde tu perfil.
        </p>

        <ul className="mt-8 space-y-3 text-sm text-mist-300">
          {[
            'Tutoriales premium con repositorio de código',
            'Cursos en vídeo y rutas de aprendizaje',
            'Plantillas y starter kits descargables',
            'Sesión mensual de preguntas y respuestas',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-react-400" aria-hidden="true">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="surface p-7 sm:p-9">
        <h2 className="text-lg">Crear cuenta</h2>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
          <Field
            id="register-name"
            label="Nombre completo"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={errors.name}
            placeholder="Ada Lovelace"
          />

          <Field
            id="register-email"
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
            id="register-password"
            label="Contraseña"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
            hint="Mínimo 8 caracteres."
            placeholder="••••••••"
          />

          <fieldset>
            <legend className="label">Plan</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {(plans.data ?? []).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPlan(option.id)}
                  aria-pressed={plan === option.id}
                  className={cx(
                    'rounded-xl border px-4 py-3 text-left transition',
                    plan === option.id
                      ? 'border-react-400/60 bg-react-400/10'
                      : 'border-white/12 hover:border-white/25',
                  )}
                >
                  <span className="block text-sm font-semibold text-mist-100">{option.name}</span>
                  <span className="mt-0.5 block font-mono text-xs text-mist-400">
                    {option.price === 0 ? 'Gratis' : `${option.price} €/mes`}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex items-start gap-3 text-sm text-mist-400">
            <input
              type="checkbox"
              checked={accept}
              onChange={(event) => setAccept(event.target.checked)}
              className="mt-0.5 size-4 accent-react-400"
            />
            Acepto las condiciones del servicio y la política de privacidad.
          </label>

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
                <Spinner /> Creando cuenta…
              </>
            ) : (
              'Crear cuenta y entrar'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-mist-400">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="link-underline">
            Inicia sesión
          </Link>
        </p>
      </section>
    </div>
  );
}
