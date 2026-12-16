import { useState } from 'react';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PostCard } from '@/components/cards/PostCard';
import { FilterChip } from '@/components/ui/Badges';
import { SearchInput, Select } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState, ErrorState } from '@/components/ui/States';

const sorts = [
  { value: 'recent', label: 'Más recientes' },
  { value: 'popular', label: 'Más populares' },
  { value: 'az', label: 'Título (A-Z)' },
];

export function BlogPage() {
  useDocumentTitle('Blog');

  const [search, setSearch] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);

  const q = useDebouncedValue(search, 300);

  const { data, loading, error, reload } = useAsync(
    (signal) =>
      api.fetchPosts(
        { q, tag: tag ?? undefined, sort: sort as 'recent' | 'popular' | 'az', page, pageSize: 5 },
        signal,
      ),
    [q, tag, sort, page],
  );

  function clearFilters() {
    setSearch('');
    setTag(null);
    setSort('recent');
    setPage(1);
  }

  return (
    <div className="shell py-14">
      <SectionHeading
        as="h1"
        eyebrow="Blog"
        title="Notas sobre el oficio de hacer apps"
        description="Opiniones sin dogmas sobre React Native, arquitectura, rendimiento y la parte humana del desarrollo móvil."
      />

      <div className="mt-10 flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <SearchInput
            id="blog-search"
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Buscar artículo…"
            label="Buscar artículos"
          />
          <Select
            id="blog-sort"
            label="Orden"
            value={sort}
            onChange={(value) => {
              setSort(value);
              setPage(1);
            }}
            options={sorts}
            hideLabel
          />
        </div>

        {data && data.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-mist-500">Temas:</span>
            {data.tags.map((item) => (
              <FilterChip
                key={item}
                active={tag === item}
                onClick={() => {
                  setTag(tag === item ? null : item);
                  setPage(1);
                }}
              >
                {item}
              </FilterChip>
            ))}
          </div>
        )}

        {data && (
          <p className="text-xs text-mist-500" role="status">
            {data.total} de {data.totalAll} artículos
          </p>
        )}
      </div>

      <div className="mt-10">
        {loading && (
          <div className="space-y-5">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="surface flex gap-5 p-5">
                <div className="skeleton h-32 w-44 shrink-0" />
                <div className="flex-1 space-y-3 py-2">
                  <div className="skeleton h-3 w-40" />
                  <div className="skeleton h-5 w-3/4" />
                  <div className="skeleton h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !loading && <ErrorState message={error.message} onRetry={reload} />}

        {data && !loading && data.items.length === 0 && (
          <EmptyState
            title="Nada por aquí"
            message="No hay artículos con esos filtros. Prueba con otro tema o limpia la búsqueda."
            action={
              <button type="button" className="btn-ghost mt-1" onClick={clearFilters}>
                Limpiar filtros
              </button>
            }
          />
        )}

        {data && data.items.length > 0 && (
          <div className="space-y-5">
            {data.items.map((post) => (
              <PostCard key={post.id} post={post} layout="horizontal" />
            ))}
          </div>
        )}

        {data && <Pagination page={data.page} total={data.total} pageSize={data.pageSize} onChange={setPage} />}
      </div>
    </div>
  );
}
