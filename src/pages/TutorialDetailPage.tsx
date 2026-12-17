import { Link, useParams } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Cover } from '@/components/ui/Cover';
import { MarkdownContent } from '@/components/ui/MarkdownContent';
import { LevelBadge, TagList } from '@/components/ui/Badges';
import { ErrorState } from '@/components/ui/States';
import { TutorialCard } from '@/components/cards/TutorialCard';
import { formatDate, formatDuration, formatNumber } from '@/lib/format';
import { NotFoundPage } from './NotFoundPage';

export function TutorialDetailPage() {
  const { slug = '' } = useParams();

  const { data: tutorial, loading, error, reload } = useAsync(
    (signal) => api.fetchTutorial(slug, signal),
    [slug],
  );

  const more = useAsync((signal) => api.fetchTutorials({ sort: 'popular', pageSize: 4 }, signal), []);

  useDocumentTitle(tutorial?.title);

  if (loading) {
    return (
      <div className="shell py-14">
        <div className="skeleton h-64 w-full" />
        <div className="skeleton mt-8 h-6 w-2/3" />
        <div className="skeleton mt-4 h-4 w-full" />
        <div className="skeleton mt-3 h-4 w-5/6" />
      </div>
    );
  }

  if (error) {
    if (error.status === 404) return <NotFoundPage />;
    return (
      <div className="shell py-20">
        <ErrorState message={error.message} onRetry={reload} />
      </div>
    );
  }

  if (!tutorial) return null;

  const related = (more.data?.items ?? []).filter((item) => item.slug !== tutorial.slug).slice(0, 3);

  return (
    <article className="pb-10">
      <div className="shell pt-10">
        <Link to="/tutoriales" className="btn-subtle -ml-2 px-2">
          ← Volver a tutoriales
        </Link>
      </div>

      <header className="shell pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <LevelBadge level={tutorial.level} />
              <span className="badge">⏱ {formatDuration(tutorial.durationMin)}</span>
            </div>

            <h1 className="mt-5 text-3xl sm:text-4xl">{tutorial.title}</h1>
            <p className="mt-4 text-base leading-7 text-mist-400">{tutorial.excerpt}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-mist-500">
              <span>
                Publicado el <time dateTime={tutorial.publishedAt}>{formatDate(tutorial.publishedAt)}</time>
              </span>
              {tutorial.updatedAt && (
                <span>
                  Actualizado el <time dateTime={tutorial.updatedAt}>{formatDate(tutorial.updatedAt)}</time>
                </span>
              )}
              <span>👁 {formatNumber(tutorial.views)} lecturas</span>
              <span>♥ {formatNumber(tutorial.likes)} me gusta</span>
            </div>

            <div className="mt-6">
              <TagList tags={tutorial.tags} />
            </div>

            {tutorial.videoUrl && !tutorial.locked && (
              <a
                href={tutorial.videoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-primary mt-7"
              >
                ▶ Ver la versión en vídeo
              </a>
            )}
          </div>

          <Cover cover={tutorial.cover} className="h-56 w-full lg:h-72" iconClassName="text-6xl" decorative={false} />
        </div>
      </header>

      <section className="shell mt-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <MarkdownContent content={tutorial.body} />
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="surface p-5">
              <h2 className="text-sm font-semibold text-mist-100">Sobre este tutorial</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-mist-500">Nivel</dt>
                  <dd className="capitalize">{tutorial.level}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mist-500">Duración</dt>
                  <dd>{formatDuration(tutorial.durationMin)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mist-500">Acceso</dt>
                  <dd>{tutorial.premium ? 'Premium' : 'Gratuito'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mist-500">Lecturas</dt>
                  <dd className="font-mono">{formatNumber(tutorial.views)}</dd>
                </div>
              </dl>
            </div>

            <div className="surface mt-4 p-5">
              <h2 className="text-sm font-semibold text-mist-100">¿Te ha servido?</h2>
              <p className="mt-2 text-sm leading-6 text-mist-400">
                Escríbeme si algo no queda claro: corrijo el tutorial con cada duda que recibo.
              </p>
              <Link to="/contacto" className="btn-ghost mt-4 w-full">
                Enviar una duda
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell mt-20">
          <h2 className="text-2xl">Seguir aprendiendo</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <TutorialCard key={item.id} tutorial={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
