import { Link } from 'react-router-dom';
import { Cover } from '@/components/ui/Cover';
import { TagList } from '@/components/ui/Badges';
import type { ProjectListItem } from '@/api';

const statusLabels: Record<string, string> = {
  shipped: 'En producción',
  'in-progress': 'En desarrollo',
  archived: 'Archivado',
};

export function ProjectCard({ project }: { project: ProjectListItem }) {
  return (
    <article className="surface surface-hover group flex h-full flex-col overflow-hidden">
      <Link to={`/proyectos/${project.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <Cover cover={project.cover} className="h-40 w-full rounded-none" iconClassName="text-4xl" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-mist-500">
            {project.year} · {project.client}
          </span>
          <span className="badge border-slate-200 text-slate-600">{statusLabels[project.status]}</span>
        </div>

        <h3 className="mt-3 text-lg">
          <Link to={`/proyectos/${project.slug}`} className="hover:text-react-400">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-mist-400">{project.tagline}</p>

        <div className="mt-4">
          <TagList tags={project.stack} limit={3} />
        </div>

        <Link
          to={`/proyectos/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-react-400"
        >
          Ver caso de estudio
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
