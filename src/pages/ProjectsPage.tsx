import { useState } from 'react';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { FilterChip } from '@/components/ui/Badges';
import { SearchInput, Select } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState, ErrorState, SkeletonGrid } from '@/components/ui/States';

const platforms = [
  { value: 'todos', label: 'Todas las plataformas' },
  { value: 'ios', label: 'iOS' },
  { value: 'android', label: 'Android' },
  { value: 'web', label: 'Web' },
  { value: 'tv', label: 'TV' },
];

const sorts = [
  { value: 'recent', label: 'Más recientes' },
  { value: 'az', label: 'Título (A-Z)' },
];

export function ProjectsPage() {
  useDocumentTitle('Proyectos');

  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState('todos');
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const q = useDebouncedValue(search, 300);

  const { data, loading, error, reload } = useAsync(
    (signal) =>
      api.fetchProjects(
        {
          q,
          platform: platform === 'todos' ? undefined : platform,
          sort: sort as 'recent' | 'az',
          featured: onlyFeatured ? true : undefined,
          page,
          pageSize: 6,
        },
        signal,
      ),
    [q, platform, sort, page, onlyFeatured],
  );

  function updateFilter<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setPage(1);
    };
  }

  const hasFilters = Boolean(search) || platform !== 'todos' || onlyFeatured;

  return (
    <div className="shell py-14">
      <SectionHeading
        as="h1"
        eyebrow="Portafolio"
        title="Proyectos que he llevado a producción"
        description="Cada caso incluye el contexto, las decisiones de arquitectura y las métricas medidas. Sin capturas bonitas sin sustancia."
      />

      <div className="mt-10 flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
          <SearchInput
            id="projects-search"
            value={search}
            onChange={updateFilter(setSearch)}
            placeholder="Buscar por nombre, stack o descripción…"
            label="Buscar proyectos"
          />
          <Select
            id="projects-platform"
            label="Plataforma"
            value={platform}
            onChange={updateFilter(setPlatform)}
            options={platforms}
            hideLabel
          />
          <Select
            id="projects-sort"
            label="Orden"
            value={sort}
            onChange={updateFilter(setSort)}
            options={sorts}
            hideLabel
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <FilterChip active={onlyFeatured} onClick={() => updateFilter(setOnlyFeatured)(!onlyFeatured)}>
            Solo destacados
          </FilterChip>

          {data && (
            <p className="text-xs text-mist-500" role="status">
              {data.total} {data.total === 1 ? 'proyecto' : 'proyectos'}
              {hasFilters ? ' con los filtros aplicados' : ''}
            </p>
          )}
        </div>
      </div>

      <div className="mt-10">
        {loading && <SkeletonGrid count={6} />}

        {error && !loading && <ErrorState message={error.message} onRetry={reload} />}

        {data && !loading && data.items.length === 0 && (
          <EmptyState
            title="Ningún proyecto coincide"
            message="Prueba con otro término de búsqueda o quita algún filtro para ver más resultados."
            action={
              <button
                type="button"
                className="btn-ghost mt-1"
                onClick={() => {
                  setSearch('');
                  setPlatform('todos');
                  setOnlyFeatured(false);
                  setPage(1);
                }}
              >
                Limpiar filtros
              </button>
            }
          />
        )}

        {data && data.items.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {data && <Pagination page={data.page} total={data.total} pageSize={data.pageSize} onChange={setPage} />}
      </div>
    </div>
  );
}
