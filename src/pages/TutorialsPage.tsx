import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { TutorialCard } from '@/components/cards/TutorialCard';
import { FilterChip } from '@/components/ui/Badges';
import { SearchInput, Select } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState, ErrorState, SkeletonGrid } from '@/components/ui/States';

const levels = [
  { value: 'todos', label: 'Todos los niveles' },
  { value: 'principiante', label: 'Principiante' },
  { value: 'intermedio', label: 'Intermedio' },
  { value: 'avanzado', label: 'Avanzado' },
];

const access = [
  { value: 'todos', label: 'Todo el contenido' },
  { value: 'gratis', label: 'Solo gratuitos' },
  { value: 'premium', label: 'Solo premium' },
];

const sorts = [
  { value: 'recent', label: 'Más recientes' },
  { value: 'popular', label: 'Más vistos' },
  { value: 'az', label: 'Título (A-Z)' },
];

export function TutorialsPage() {
  useDocumentTitle('Tutoriales');

  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('todos');
  const [plan, setPlan] = useState<string>('todos');
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);

  const q = useDebouncedValue(search, 300);

  const { data, loading, error, reload } = useAsync(
    (signal) =>
      api.fetchTutorials(
        {
          q,
          level,
          plan: plan as 'todos' | 'gratis' | 'premium',
          tag: tag ?? undefined,
          sort: sort as 'recent' | 'popular' | 'az',
          page,
          pageSize: 6,
        },
        signal,
      ),
    [q, level, plan, tag, sort, page],
  );

  function reset<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setPage(1);
    };
  }

  function clearFilters() {
    setSearch('');
    setLevel('todos');
    setPlan('todos');
    setTag(null);
    setSort('recent');
    setPage(1);
  }

  const hasFilters = Boolean(search) || level !== 'todos' || plan !== 'todos' || Boolean(tag);

  return (
    <div className="shell py-14">
      <SectionHeading
        as="h1"
        eyebrow="Tutoriales"
        title="Guías escritas desde el código de producción"
        description="Cada tutorial nace de un problema real en un proyecto. Incluyen mediciones, alternativas descartadas y los errores que cometí por el camino."
      />

      <div className="mt-10 flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <SearchInput
            id="tutorials-search"
            value={search}
            onChange={reset(setSearch)}
            placeholder="Buscar tutorial…"
            label="Buscar tutoriales"
          />
          <Select id="tutorials-level" label="Nivel" value={level} onChange={reset(setLevel)} options={levels} hideLabel />
          <Select
            id="tutorials-access"
            label="Acceso"
            value={plan}
            onChange={reset(setPlan)}
            options={access}
            hideLabel
          />
          <Select id="tutorials-sort" label="Orden" value={sort} onChange={reset(setSort)} options={sorts} hideLabel />
        </div>

        {data && data.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-mist-500">Etiquetas:</span>
            {data.tags.map((item) => (
              <FilterChip
                key={item}
                active={tag === item}
                onClick={() => reset(setTag)(tag === item ? null : item)}
              >
                {item}
              </FilterChip>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          {data && (
            <p className="text-xs text-mist-500" role="status">
              {data.total} de {data.totalAll} tutoriales
            </p>
          )}
          {hasFilters && (
            <button type="button" className="text-xs text-react-400 hover:underline" onClick={clearFilters}>
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      <div className="mt-10">
        {loading && <SkeletonGrid count={6} />}
        {error && !loading && <ErrorState message={error.message} onRetry={reload} />}

        {data && !loading && data.items.length === 0 && (
          <EmptyState
            title="Sin resultados"
            message="No hay tutoriales con esos filtros. Prueba a quitar la etiqueta o buscar otro término."
            action={
              <button type="button" className="btn-ghost mt-1" onClick={clearFilters}>
                Limpiar filtros
              </button>
            }
          />
        )}

        {data && data.items.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        )}

        {data && <Pagination page={data.page} total={data.total} pageSize={data.pageSize} onChange={setPage} />}
      </div>

      <aside className="surface mt-16 flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg">Los tutoriales premium incluyen el código fuente</h2>
          <p className="mt-1 max-w-xl text-sm text-mist-400">
            Repositorio completo, notas de migración y acceso a la sesión mensual de preguntas.
          </p>
        </div>
        <Link to="/precios" className="btn-primary shrink-0">
          Ver planes
        </Link>
      </aside>
    </div>
  );
}
