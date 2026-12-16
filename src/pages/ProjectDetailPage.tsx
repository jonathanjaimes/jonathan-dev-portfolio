import { Link, useParams } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Cover } from '@/components/ui/Cover';
import { MarkdownContent } from '@/components/ui/MarkdownContent';
import { TagList } from '@/components/ui/Badges';
import { ErrorState } from '@/components/ui/States';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { NotFoundPage } from './NotFoundPage';

const statusLabels: Record<string, string> = {
  shipped: 'En producción',
  'in-progress': 'En desarrollo',
  archived: 'Archivado',
};

const platformLabels: Record<string, string> = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
  tv: 'TV',
  watch: 'watchOS',
};

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { data: project, loading, error, reload } = useAsync(
    (signal) => api.fetchProject(slug, signal),
    [slug],
  );

  const others = useAsync(
    (signal) => api.fetchProjects({ pageSize: 4, sort: 'recent' }, signal),
    [slug],
  );

  useDocumentTitle(project?.title);

  if (loading) {
    return (
      <div className="shell py-14">
        <div className="skeleton h-8 w-40" />
        <div className="skeleton mt-6 h-64 w-full" />
        <div className="skeleton mt-6 h-4 w-3/4" />
        <div className="skeleton mt-3 h-4 w-2/3" />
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

  if (!project) return null;

  const related = (others.data?.items ?? []).filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <article className="pb-10">
      <div className="shell pt-10">
        <Link to="/proyectos" className="btn-subtle -ml-2 px-2">
          ← Volver a proyectos
        </Link>
      </div>

      <header className="shell pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">
              {project.year} · {project.client}
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">{project.title}</h1>
            <p className="mt-4 text-base leading-7 text-mist-400">{project.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
              <div>
                <dt className="text-xs text-mist-500">Rol</dt>
                <dd className="mt-1 text-sm font-medium text-mist-100">{project.role}</dd>
              </div>
              <div>
                <dt className="text-xs text-mist-500">Estado</dt>
                <dd className="mt-1 text-sm font-medium text-mist-100">{statusLabels[project.status]}</dd>
              </div>
              <div>
                <dt className="text-xs text-mist-500">Plataformas</dt>
                <dd className="mt-1 text-sm font-medium text-mist-100">
                  {project.platforms.map((platform) => platformLabels[platform]).join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-mist-500">Año</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-mist-100">{project.year}</dd>
              </div>
            </dl>

            <div className="mt-7">
              <TagList tags={project.stack} />
            </div>

            {(project.links.repo || project.links.store || project.links.web) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.store && (
                  <a href={project.links.store} target="_blank" rel="noreferrer noopener" className="btn-primary">
                    Ver en la store
                  </a>
                )}
                {project.links.repo && (
                  <a href={project.links.repo} target="_blank" rel="noreferrer noopener" className="btn-ghost">
                    Repositorio
                  </a>
                )}
                {project.links.web && (
                  <a href={project.links.web} target="_blank" rel="noreferrer noopener" className="btn-ghost">
                    Sitio web
                  </a>
                )}
              </div>
            )}
          </div>

          <Cover cover={project.cover} className="h-64 w-full lg:h-80" iconClassName="text-7xl" decorative={false} />
        </div>
      </header>

      {project.metrics.length > 0 && (
        <section className="shell mt-14">
          <ul className="surface grid divide-y divide-white/8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <li key={metric.label} className="px-6 py-6 text-center">
                <p className="font-mono text-2xl font-semibold text-react-400">{metric.value}</p>
                <p className="mt-1 text-xs text-mist-500">{metric.label}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="shell mt-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <MarkdownContent content={project.body} />
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="surface p-5">
              <h2 className="text-sm font-semibold text-mist-100">¿Un reto parecido?</h2>
              <p className="mt-2 text-sm leading-6 text-mist-400">
                Cuéntame el problema y te digo con franqueza si puedo ayudarte y cuánto costaría.
              </p>
              <Link to="/contacto" className="btn-primary mt-4 w-full">
                Escríbeme
              </Link>
            </div>

            <nav className="surface mt-4 p-5" aria-label="Enlaces de la sección">
              <h2 className="text-sm font-semibold text-mist-100">En esta página</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#contenido" className="text-mist-400 hover:text-react-400">
                    Caso de estudio completo
                  </a>
                </li>
                <li>
                  <Link to="/proyectos" className="text-mist-400 hover:text-react-400">
                    Todos los proyectos
                  </Link>
                </li>
                <li>
                  <Link to="/tutoriales" className="text-mist-400 hover:text-react-400">
                    Tutoriales relacionados
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell mt-20">
          <h2 className="text-2xl">Otros proyectos</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
