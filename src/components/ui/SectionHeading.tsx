import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div
      className={cx(
        'flex w-full flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start',
        Boolean(action) && 'sm:flex-row sm:items-end sm:justify-between',
      )}
    >
      <div className={cx('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <Tag className={cx(Tag === 'h1' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl')}>{title}</Tag>
        {description && <p className="mt-3 text-sm leading-6 text-mist-400 sm:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
