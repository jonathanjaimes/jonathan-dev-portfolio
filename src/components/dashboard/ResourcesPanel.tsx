import { Spinner } from '@/components/ui/States';
import { formatNumber, formatShortDate } from '@/lib/format';
import { cx } from '@/lib/cx';
import type { GatedResource } from '@/types';

const kindLabels: Record<string, string> = {
  'starter-kit': 'Starter kit',
  plantilla: 'Plantilla',
  snippet: 'Snippets',
  ebook: 'Ebook',
};

interface ResourcesPanelProps {
  resources: GatedResource[];
  pendingId: string | null;
  onDownload: (resourceId: string) => void;
}

export function ResourcesPanel({ resources, pendingId, onDownload }: ResourcesPanelProps) {
  return (
    <section aria-labelledby="recursos-title">
      <h2 id="recursos-title" className="text-xl">
        Recursos descargables
      </h2>
      <p className="mt-1 text-sm text-mist-400">
        Plantillas, snippets y kits base listos para usar en tus proyectos.
      </p>

      <ul className="surface mt-6 divide-y divide-white/8">
        {resources.map((resource) => (
          <li key={resource.id} className="flex flex-wrap items-center gap-4 p-5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-mist-100">{resource.title}</h3>
                <span className="badge">{kindLabels[resource.kind] ?? resource.kind}</span>
                {resource.requiredPlan !== 'free' && (
                  <span className="badge border-react-400/30 text-react-400 capitalize">
                    {resource.requiredPlan}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-mist-500">
                {resource.sizeLabel} · actualizado el {formatShortDate(resource.updatedAt)} ·{' '}
                {formatNumber(resource.downloads)} descargas
              </p>
            </div>

            <button
              type="button"
              className={cx('shrink-0 px-3 py-2 text-xs', resource.locked ? 'btn-ghost' : 'btn-primary')}
              onClick={() => onDownload(resource.id)}
              disabled={pendingId === resource.id}
            >
              {pendingId === resource.id ? (
                <Spinner />
              ) : resource.locked ? (
                `Necesitas ${resource.requiredPlan}`
              ) : (
                '↓ Descargar'
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
