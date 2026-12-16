import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

/* ------------------------------- Spinner ------------------------------ */

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Cargando"
      className={cx(
        'inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent',
        className,
      )}
    />
  );
}

/* ------------------------------ Skeletons ----------------------------- */

export function SkeletonCard() {
  return (
    <div className="surface p-6">
      <div className="skeleton h-32 w-full" />
      <div className="skeleton mt-4 h-4 w-2/3" />
      <div className="skeleton mt-2 h-3 w-full" />
      <div className="skeleton mt-2 h-3 w-4/5" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

/* ------------------------------- Estados ------------------------------ */

export function ErrorState({
  title = 'Algo ha salido mal',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="surface flex flex-col items-center gap-3 px-6 py-10 text-center" role="alert">
      <span className="text-3xl" aria-hidden="true">
        ⚠️
      </span>
      <h3 className="text-base">{title}</h3>
      <p className="max-w-md text-sm text-mist-400">{message}</p>
      {onRetry && (
        <button type="button" className="btn-ghost mt-1" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  message,
  action,
  icon = '🔍',
}: {
  title: string;
  message: string;
  action?: ReactNode;
  icon?: string;
}) {
  return (
    <div className="surface flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="text-3xl" aria-hidden="true">
        {icon}
      </span>
      <h3 className="text-base">{title}</h3>
      <p className="max-w-md text-sm text-mist-400">{message}</p>
      {action}
    </div>
  );
}
