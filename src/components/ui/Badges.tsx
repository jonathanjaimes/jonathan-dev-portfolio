import { cx } from '@/lib/cx';

/* -------------------------------- Tag --------------------------------- */

export function Tag({ children, className }: { children: string; className?: string }) {
  return <span className={cx('badge', className)}>{children}</span>;
}

export function TagList({ tags, limit }: { tags: string[]; limit?: number }) {
  const visible = limit ? tags.slice(0, limit) : tags;
  const rest = limit ? tags.length - visible.length : 0;
  return (
    <ul className="flex flex-wrap gap-2">
      {visible.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Tag className="text-mist-500">{`+${rest}`}</Tag>
        </li>
      )}
    </ul>
  );
}

/* ------------------------------- Chip filtro --------------------------- */

interface FilterChipProps {
  active: boolean;
  onClick: () => void;
  children: string;
  count?: number;
}

export function FilterChip({ active, onClick, children, count }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'chip',
        active
          ? 'border-react-400/60 bg-react-400/15 text-react-400'
          : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900',
      )}
    >
      {children}
      {typeof count === 'number' && <span className="ml-1.5 text-[0.7rem] opacity-70">{count}</span>}
    </button>
  );
}

/* ------------------------------ Nivel badge ---------------------------- */

const levelStyles: Record<string, string> = {
  principiante: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  intermedio: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  avanzado: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
};

export function LevelBadge({ level }: { level: string }) {
  return (
    <span className={cx('badge capitalize', levelStyles[level] ?? '')}>
      {level}
    </span>
  );
}

/* ------------------------------ Plan badge ----------------------------- */

const planStyles: Record<string, string> = {
  free: 'border-slate-200 bg-slate-50 text-slate-700',
  pro: 'border-react-400/40 bg-react-400/12 text-react-400',
  team: 'border-violet-accent/40 bg-violet-accent/12 text-violet-300',
};

export function PlanBadge({ plan, className }: { plan: string; className?: string }) {
  const labels: Record<string, string> = { free: 'Free', pro: 'Pro', team: 'Team' };
  return (
    <span className={cx('badge', planStyles[plan] ?? '', className)}>
      <span aria-hidden="true">{plan === 'free' ? '◦' : plan === 'pro' ? '★' : '◆'}</span>
      Plan {labels[plan] ?? plan}
    </span>
  );
}

/* ---------------------------- Barra de progreso ------------------------ */

export function ProgressBar({
  value,
  max,
  label,
  className,
}: {
  value: number;
  max: number;
  label?: string;
  className?: string;
}) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-mist-400">
          <span>{label}</span>
          <span className="font-mono">{percent}%</span>
        </div>
      )}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progreso'}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-react-400 to-violet-accent transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

/* -------------------------------- Avatar ------------------------------- */

export function Avatar({
  initials,
  className,
  gradient = 'from-react-400 to-violet-accent',
}: {
  initials: string;
  className?: string;
  gradient?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold text-ink-950',
        gradient,
        className ?? 'size-10 text-sm',
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
