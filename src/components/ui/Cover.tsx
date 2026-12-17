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
 * Portada minimalista basada en imágenes limpias (diagramas o esquemas técnicos)
 * sobre fondo neutro, sin degradados de color ni iconos emoji.
 */
export function Cover({ cover, className, decorative = true }: CoverProps) {
  const src = cover.image ?? '/covers/code-module.svg';

  return (
    <div
      className={cx('cover border-b border-slate-200 bg-slate-50', className)}
      aria-hidden={decorative || undefined}
    >
      <img
        src={src}
        alt={decorative ? '' : (cover.alt ?? '')}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
