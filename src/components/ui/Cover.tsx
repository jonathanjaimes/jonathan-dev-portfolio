import { cx } from '@/lib/cx';
import type { Cover as CoverModel } from '@/types';

interface CoverProps {
  cover: CoverModel;
  className?: string;
  iconClassName?: string;
  /** Las portadas decorativas se ocultan a los lectores de pantalla. */
  decorative?: boolean;
}

/**
 * Portada generada con un gradiente CSS.
 * Decisión deliberada: el sitio no depende de imágenes externas ni de un CDN.
 */
export function Cover({ cover, className, iconClassName, decorative = true }: CoverProps) {
  return (
    <div
      className={cx('cover', className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${cover.from}, ${cover.to})` }}
      aria-hidden={decorative || undefined}
    >
      <div className="cover-grid" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 50% 120%, rgba(5,8,15,0.72), transparent 60%)' }}
      />
      <span className={cx('relative select-none drop-shadow-lg', iconClassName ?? 'text-5xl')}>
        {cover.icon}
      </span>
    </div>
  );
}
