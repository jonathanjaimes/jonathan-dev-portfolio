import { Link } from 'react-router-dom';
import { PlanBadge, ProgressBar } from '@/components/ui/Badges';
import { Spinner } from '@/components/ui/States';
import { formatCurrency, formatRelative, formatShortDate } from '@/lib/format';
import { cx } from '@/lib/cx';
import type { GatedCourse, Invoice, PlanId, Subscription } from '@/types';

/* ------------------------------- KPIs -------------------------------- */

export function KpiGrid({ kpis }: { kpis: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <div key={kpi.label} className="surface p-5">
          <dt className="text-xs text-mist-500">{kpi.label}</dt>
          <dd className="mt-2 font-mono text-2xl font-semibold text-mist-100">{kpi.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------ Actividad ----------------------------- */

const activityIcons: Record<string, string> = {
  tutorial: '📘',
  curso: '🎓',
  descarga: '⬇️',
  factura: '🧾',
  login: '🔐',
};

export function ActivityPanel({ activity }: { activity: { id: string; date: string; label: string; detail: string; kind: string }[] }) {
  return (
    <section aria-labelledby="actividad-title" className="surface p-6">
      <h2 id="actividad-title" className="text-base">
        Actividad reciente
      </h2>
      <ol className="mt-5 space-y-4">
        {activity.map((event) => (
          <li key={event.id} className="flex gap-3">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/6 text-sm"
              aria-hidden="true"
            >
              {activityIcons[event.kind] ?? '•'}
            </span>
            <div className="min-w-0">
              <p className="text-sm text-mist-100">{event.label}</p>
              <p className="text-xs text-mist-500">{event.detail}</p>
              <p className="mt-0.5 text-[0.7rem] text-mist-500">{formatRelative(event.date)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------ Progreso ------------------------------ */

export function ProgressPanel({ courses }: { courses: GatedCourse[] }) {
  const available = courses.filter((course) => !course.locked);
  const completed = available.reduce((sum, course) => sum + course.completedLessons, 0);
  const total = available.reduce((sum, course) => sum + course.lessons, 0);

  return (
    <section aria-labelledby="progreso-title" className="surface p-6">
      <h2 id="progreso-title" className="text-base">
        Progreso global
      </h2>
      <ProgressBar className="mt-5" value={completed} max={total} label={`${completed} de ${total} lecciones`} />

      <ul className="mt-6 space-y-4">
        {available.slice(0, 4).map((course) => (
          <li key={course.id}>
            <p className="mb-1.5 truncate text-xs text-mist-400">{course.title}</p>
            <ProgressBar value={course.completedLessons} max={course.lessons} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------- Suscripción ------------------------------ */

export function SubscriptionCard({
  subscription,
  pendingPlan,
  onChangePlan,
}: {
  subscription: Subscription;
  pendingPlan: PlanId | null;
  onChangePlan: (plan: PlanId) => void;
}) {
  const statusLabels: Record<string, string> = {
    active: 'Activa',
    trialing: 'En prueba',
    past_due: 'Pago pendiente',
    canceled: 'Cancelada',
  };

  const plans: { id: PlanId; label: string; price: string }[] = [
    { id: 'free', label: 'Free', price: '0 €' },
    { id: 'pro', label: 'Pro', price: '19 €' },
    { id: 'team', label: 'Team', price: '59 €' },
  ];

  return (
    <section aria-labelledby="suscripcion-title" className="surface p-6">
      <h2 id="suscripcion-title" className="text-base">
        Tu suscripción
      </h2>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <PlanBadge plan={subscription.plan} />
        <span
          className={cx(
            'badge',
            subscription.status === 'active'
              ? 'border-emerald-400/30 text-emerald-300'
              : subscription.status === 'past_due'
                ? 'border-rose-400/30 text-rose-300'
                : 'border-white/12',
          )}
        >
          {statusLabels[subscription.status]}
        </span>
        <span className="text-xs text-mist-500">
          {subscription.seats} {subscription.seats === 1 ? 'asiento' : 'asientos'}
        </span>
      </div>

      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-mist-500">Suscriptora desde</dt>
          <dd>{formatShortDate(subscription.since)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-mist-500">Próxima renovación</dt>
          <dd>{formatShortDate(subscription.renewsAt)}</dd>
        </div>
      </dl>

      <h3 className="mt-7 text-xs font-semibold tracking-wide text-mist-400 uppercase">Cambiar de plan</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {plans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => onChangePlan(plan.id)}
            disabled={subscription.plan === plan.id || pendingPlan === plan.id}
            className={cx(
              'rounded-xl border px-4 py-3 text-left transition disabled:opacity-60',
              subscription.plan === plan.id
                ? 'border-react-400/60 bg-react-400/10'
                : 'border-white/12 hover:border-white/25',
            )}
          >
            <span className="flex items-center justify-between text-sm font-semibold text-mist-100">
              {plan.label}
              {pendingPlan === plan.id && <Spinner className="size-3.5" />}
            </span>
            <span className="mt-0.5 block font-mono text-xs text-mist-400">{plan.price}/mes</span>
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-mist-500">
        ¿Necesitas más asientos o facturación anual?{' '}
        <Link to="/contacto" className="link-underline">
          Escríbeme
        </Link>
        .
      </p>
    </section>
  );
}

/* ----------------------------- Facturación ---------------------------- */

export function InvoicesPanel({ invoices }: { invoices: Invoice[] }) {
  const statusStyles: Record<string, string> = {
    paid: 'border-emerald-400/30 text-emerald-300',
    open: 'border-amber-400/30 text-amber-300',
    failed: 'border-rose-400/30 text-rose-300',
  };
  const statusLabels: Record<string, string> = {
    paid: 'Pagada',
    open: 'Pendiente',
    failed: 'Fallida',
  };

  const total = invoices
    .filter((invoice) => invoice.status === 'paid')
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <section aria-labelledby="facturas-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="facturas-title" className="text-xl">
            Facturación
          </h2>
          <p className="mt-1 text-sm text-mist-400">
            Historial de pagos. Total abonado en los últimos 12 meses: {formatCurrency(total)}.
          </p>
        </div>
        <button type="button" className="btn-ghost px-3 py-2 text-xs" disabled>
          Exportar CSV
        </button>
      </div>

      <div className="surface mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <caption className="sr-only">Historial de facturas</caption>
          <thead>
            <tr className="border-b border-white/10 text-left text-xs text-mist-500 uppercase">
              <th scope="col" className="px-5 py-3 font-medium">
                Factura
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Fecha
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Plan
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Importe
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Estado
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-white/6 last:border-0">
                <td className="px-5 py-3.5 font-mono text-xs text-mist-300">{invoice.id}</td>
                <td className="px-5 py-3.5 text-mist-400">{formatShortDate(invoice.date)}</td>
                <td className="px-5 py-3.5 text-mist-400 capitalize">{invoice.plan}</td>
                <td className="px-5 py-3.5 font-mono text-mist-100">
                  {formatCurrency(invoice.amount, invoice.currency)}
                </td>
                <td className="px-5 py-3.5">
                  <span className={cx('badge', statusStyles[invoice.status])}>
                    {statusLabels[invoice.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* -------------------------------- Perfil ------------------------------ */

export function ProfilePanel({
  name,
  email,
  initials,
  joinedAt,
  onLogout,
  onCancel,
  canceling,
}: {
  name: string;
  email: string;
  initials: string;
  joinedAt: string;
  onLogout: () => void;
  onCancel: () => void;
  canceling: boolean;
}) {
  return (
    <section aria-labelledby="perfil-title" className="grid gap-5 lg:grid-cols-2">
      <div className="surface p-6">
        <h2 id="perfil-title" className="text-base">
          Datos de la cuenta
        </h2>

        <div className="mt-5 flex items-center gap-4">
          <span
            className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-react-400 to-violet-accent font-semibold text-ink-950"
            aria-hidden="true"
          >
            {initials}
          </span>
          <div>
            <p className="font-semibold text-mist-100">{name}</p>
            <p className="text-sm text-mist-400">{email}</p>
          </div>
        </div>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-mist-500">Miembro desde</dt>
            <dd>{formatShortDate(joinedAt)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-mist-500">Correo verificado</dt>
            <dd className="text-emerald-400">Sí</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-mist-500">Doble factor</dt>
            <dd className="text-mist-500">No configurado</dd>
          </div>
        </dl>

        <button type="button" className="btn-ghost mt-6 w-full" disabled>
          Editar perfil
        </button>
      </div>

      <div className="surface border-rose-500/20 p-6">
        <h2 className="text-base text-rose-200">Zona sensible</h2>
        <p className="mt-2 text-sm leading-6 text-mist-400">
          Cerrar sesión en este dispositivo o cancelar la suscripción. Al cancelar vuelves al plan
          Free y conservas el acceso público.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button type="button" className="btn-ghost" onClick={onLogout}>
            Cerrar sesión
          </button>
          <button type="button" className="btn-ghost border-rose-500/40 text-rose-300" onClick={onCancel} disabled={canceling}>
            {canceling ? (
              <>
                <Spinner /> Cancelando…
              </>
            ) : (
              'Cancelar suscripción'
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
