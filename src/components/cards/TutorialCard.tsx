import { Link } from 'react-router-dom';
import { Cover } from '@/components/ui/Cover';
import { LevelBadge, TagList } from '@/components/ui/Badges';
import { formatDate, formatDuration, formatNumber } from '@/lib/format';
import type { TutorialListItem } from '@/api';

export function TutorialCard({ tutorial }: { tutorial: TutorialListItem }) {
  return (
    <article className="surface surface-hover group flex h-full flex-col overflow-hidden">
      <Link to={`/tutoriales/${tutorial.slug}`} className="relative block" tabIndex={-1} aria-hidden="true">
        <Cover cover={tutorial.cover} className="h-36 w-full rounded-none" iconClassName="text-4xl" />
        {tutorial.premium && (
          <span className="absolute top-3 right-3 rounded-full bg-ink-950/80 px-2.5 py-1 text-[0.7rem] font-semibold text-amber-300 backdrop-blur">
            ★ Premium
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <LevelBadge level={tutorial.level} />
          <span className="text-xs text-mist-500">{formatDuration(tutorial.durationMin)}</span>
        </div>

        <h3 className="mt-3 text-lg leading-snug">
          <Link to={`/tutoriales/${tutorial.slug}`} className="hover:text-react-400">
            {tutorial.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-mist-400">{tutorial.excerpt}</p>

        <div className="mt-4">
          <TagList tags={tutorial.tags} limit={3} />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-mist-500">
          <time dateTime={tutorial.publishedAt}>{formatDate(tutorial.publishedAt)}</time>
          <span className="flex items-center gap-3">
            <span title="Visualizaciones">👁 {formatNumber(tutorial.views)}</span>
            <span title="Me gusta">♥ {formatNumber(tutorial.likes)}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
