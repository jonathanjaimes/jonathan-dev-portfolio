import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuth } from '@/features/auth/useAuth';
import { PlanBadge } from '@/components/ui/Badges';
import { ErrorState } from '@/components/ui/States';
import { CoursesPanel } from '@/components/dashboard/CoursesPanel';
import { ResourcesPanel } from '@/components/dashboard/ResourcesPanel';
import {
  ActivityPanel,
  InvoicesPanel,
  KpiGrid,
  ProfilePanel,
  ProgressPanel,
  SubscriptionCard,
} from '@/components/dashboard/Panels';
import { cx } from '@/lib/cx';
import { formatShortDate } from '@/lib/format';
import type { PlanId } from '@/types';

type TabId = 'resumen' | 'cursos' | 'recursos' | 'facturacion' | 'perfil';

const tabs: { id: TabId; label: string }[] = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'facturacion', label: 'Facturación' },
  { id: 'perfil', label: 'Perfil' },
];

interface Notice {
  kind: 'ok' | 'error';
  message: string;
}

export function DashboardPage() {
  useDocumentTitle('Dashboard');

  const { user, logout, changePlan } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<TabId>('resumen');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [pendingCourse, setPendingCourse] = useState<string | null>(null);
  const [pendingResource, setPendingResource] = useState<string | null>(null);
  const [pendingPlan, setPendingPlan] = useState<PlanId | null>(null);

  const { data, loading, error, reload, mutate } = useAsync(
    (signal) => api.fetchDashboard(signal),
    [user?.subscription.plan],
  );

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  if (loading && !data) {
    return (
      <div className="shell space-y-6 py-14">
        <div className="skeleton h-10 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="skeleton h-24" />
          ))}
        </div>
        <div className="skeleton h-64 w-full" />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="shell py-20">
        <ErrorState message={error.message} onRetry={reload} />
      </div>
    );
  }

  if (!data || !user) return null;

  async function handleProgress(courseId: string, delta: number) {
    setPendingCourse(courseId);
    try {
      const result = await api.updateCourseProgress(courseId, delta);
      mutate((current) =>
        current
          ? {
              ...current,
              courses: current.courses.map((course) =>
                course.id === courseId ? { ...course, completedLessons: result.completedLessons } : course,
              ),
            }
          : current,
      );
      setNotice({ kind: 'ok', message: 'Progreso actualizado. ¡Sigue así!' });
    } catch (cause) {
      setNotice({ kind: 'error', message: api.toApiError(cause).message });
    } finally {
      setPendingCourse(null);
    }
  }

  async function handleDownload(resourceId: string) {
    const resource = data?.resources.find((item) => item.id === resourceId);
    if (resource?.locked) {
      setNotice({
        kind: 'error',
        message: `Este recurso requiere el plan ${resource.requiredPlan}. Ve a la página de planes para mejorarlo.`,
      });
      return;
    }

    setPendingResource(resourceId);
    try {
      await api.downloadResource(resourceId);
      setNotice({ kind: 'ok', message: 'Descarga iniciada. Revisa el enlace en tu correo.' });
    } catch (cause) {
      setNotice({ kind: 'error', message: api.toApiError(cause).message });
    } finally {
      setPendingResource(null);
    }
  }

  async function handlePlanChange(plan: PlanId) {
    setPendingPlan(plan);
    try {
      await changePlan(plan);
      setNotice({ kind: 'ok', message: `Plan actualizado a ${plan}.` });
    } catch (cause) {
      setNotice({ kind: 'error', message: api.toApiError(cause).message });
    } finally {
      setPendingPlan(null);
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="shell py-12">
      {/* ------------------------------ Cabecera ----------------------------- */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Área de suscriptores</p>
          <h1 className="mt-3 text-3xl sm:text-4xl">{data.greeting}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-3 text-sm text-mist-400">
            <PlanBadge plan={data.subscription.plan} />
            <span>
              Próxima renovación el <time dateTime={data.subscription.renewsAt}>{formatShortDate(data.subscription.renewsAt)}</time>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/tutoriales" className="btn-ghost">
            Explorar tutoriales
          </Link>
          <Link to="/precios" className="btn-primary">
            Gestionar plan
          </Link>
        </div>
      </header>

      {notice && (
        <p
          role={notice.kind === 'error' ? 'alert' : 'status'}
          className={cx(
            'mt-6 rounded-xl border px-4 py-3 text-sm',
            notice.kind === 'ok'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300',
          )}
        >
          {notice.message}
        </p>
      )}

      {/* -------------------------------- KPIs ------------------------------- */}
      <div className="mt-8">
        <KpiGrid kpis={data.kpis} />
      </div>

      {/* -------------------------------- Tabs ------------------------------- */}
      <div className="mt-10 overflow-x-auto border-b border-white/10">
        <div role="tablist" aria-label="Secciones del dashboard" className="flex min-w-max gap-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls={`panel-${item.id}`}
              onClick={() => setTab(item.id)}
              className={cx(
                'cursor-pointer border-b-2 px-4 py-3 text-sm font-medium transition',
                tab === item.id
                  ? 'border-react-400 text-react-400'
                  : 'border-transparent text-mist-400 hover:text-mist-100',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        tabIndex={0}
        className="mt-10 focus:outline-none"
      >
        {tab === 'resumen' && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              <ProgressPanel courses={data.courses} />
              <SubscriptionCard
                subscription={data.subscription}
                pendingPlan={pendingPlan}
                onChangePlan={handlePlanChange}
              />
            </div>
            <ActivityPanel activity={data.activity} />
          </div>
        )}

        {tab === 'cursos' && (
          <CoursesPanel courses={data.courses} pendingId={pendingCourse} onProgress={handleProgress} />
        )}

        {tab === 'recursos' && (
          <ResourcesPanel
            resources={data.resources}
            pendingId={pendingResource}
            onDownload={handleDownload}
          />
        )}

        {tab === 'facturacion' && <InvoicesPanel invoices={data.invoices} />}

        {tab === 'perfil' && (
          <ProfilePanel
            name={user.name}
            email={user.email}
            initials={user.initials}
            joinedAt={user.joinedAt}
            onLogout={handleLogout}
            onCancel={() => handlePlanChange('free')}
            canceling={pendingPlan === 'free'}
          />
        )}
      </div>
    </div>
  );
}
