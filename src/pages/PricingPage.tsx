import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuth } from '@/features/auth/useAuth';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ErrorState, Spinner } from '@/components/ui/States';
import { PlanBadge } from '@/components/ui/Badges';
import { cx } from '@/lib/cx';
import type { PlanId } from '@/types';

const faqs = [
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer:
      'Sí. La suscripción se cancela desde el dashboard en dos clics y mantienes el acceso hasta el final del periodo ya pagado.',
  },
  {
    question: '¿Qué incluye exactamente el plan Pro?',
    answer:
      'Todos los tutoriales premium, los cursos en vídeo con repositorio, las plantillas y starter kits, la sesión mensual de preguntas en directo y el Discord privado.',
  },
  {
    question: '¿Sirve para mi equipo?',
    answer:
      'El plan Team incluye cinco asientos, licencia comercial de las plantillas, revisión trimestral de arquitectura y una ruta de aprendizaje adaptada a vuestro stack.',
  },
  {
    question: '¿Emitís factura?',
    answer:
      'Sí, todas las facturas quedan disponibles en el dashboard con el IVA desglosado y datos fiscales configurables.',
  },
];

export function PricingPage() {
  useDocumentTitle('Planes y precios');

  const { isAuthenticated, user, changePlan } = useAuth();
  const navigate = useNavigate();
  const [pending, setPending] = useState<PlanId | null>(null);
  const [error, setError] = useState<string | null>(null);

  const plans = useAsync((signal) => api.fetchPlans(signal), []);

  async function handleSelect(plan: PlanId) {
    setError(null);

    if (!isAuthenticated) {
      navigate(`/registro?plan=${plan}`);
      return;
    }

    setPending(plan);
    try {
      await changePlan(plan);
      navigate('/dashboard');
    } catch (cause) {
      setError(api.toApiError(cause).message);
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="shell py-14">
      <SectionHeading
        as="h1"
        eyebrow="Suscripción"
        title="Aprende React Native al nivel que exige producción"
        align="center"
        description="Contenido técnico sin relleno. Cancela cuando quieras, sin permanencia ni letra pequeña."
      />

      {plans.error && (
        <div className="mt-10">
          <ErrorState message={plans.error.message} onRetry={plans.reload} />
        </div>
      )}

      {plans.loading && (
        <div className="mt-16 flex justify-center">
          <Spinner className="size-6 text-react-400" />
        </div>
      )}

      {error && (
        <p className="mt-8 text-center text-sm text-rose-400" role="alert">
          {error}
        </p>
      )}

      {plans.data && (
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.data.map((plan) => {
            const isCurrent = user?.subscription.plan === plan.id;
            return (
              <section
                key={plan.id}
                className={cx(
                  'surface relative flex flex-col p-7',
                  plan.highlighted && 'border-react-400/40 ring-1 ring-react-400/20',
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-7 rounded-full bg-react-400 px-3 py-1 text-xs font-semibold text-ink-950">
                    Más popular
                  </span>
                )}

                <h2 className="text-lg">{plan.name}</h2>
                <p className="mt-1 text-sm text-mist-400">{plan.tagline}</p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-semibold text-mist-100">
                    {plan.price === 0 ? 'Gratis' : `${plan.price} €`}
                  </span>
                  {plan.price > 0 && <span className="text-sm text-mist-500">/ {plan.interval}</span>}
                </p>

                <ul className="mt-7 flex-1 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-0.5 text-react-400" aria-hidden="true">
                        ✓
                      </span>
                      <span className="text-mist-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelect(plan.id)}
                  disabled={isCurrent || pending === plan.id}
                  className={cx('mt-8 w-full', plan.highlighted ? 'btn-primary' : 'btn-ghost')}
                >
                  {pending === plan.id ? (
                    <Spinner />
                  ) : isCurrent ? (
                    'Tu plan actual'
                  ) : isAuthenticated ? (
                    'Cambiar a este plan'
                  ) : (
                    'Empezar ahora'
                  )}
                </button>
              </section>
            );
          })}
        </div>
      )}

      {isAuthenticated && user && (
        <p className="mt-8 flex items-center justify-center gap-3 text-sm text-mist-400">
          Estás en el <PlanBadge plan={user.subscription.plan} /> ·{' '}
          <Link to="/dashboard" className="link-underline">
            Ir a mi dashboard
          </Link>
        </p>
      )}

      <section className="mt-20">
        <h2 className="text-2xl">Preguntas frecuentes</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {faqs.map((faq) => (
            <details key={faq.question} className="surface group p-5 open:border-react-400/30">
              <summary className="cursor-pointer list-none text-sm font-semibold text-mist-100 marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-react-400 transition-transform group-open:rotate-45" aria-hidden="true">
                    ＋
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-mist-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
