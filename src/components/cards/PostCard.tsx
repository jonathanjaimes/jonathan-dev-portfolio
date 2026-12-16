import { Link } from 'react-router-dom';
import { Cover } from '@/components/ui/Cover';
import { TagList } from '@/components/ui/Badges';
import { formatDate, formatNumber } from '@/lib/format';
import type { PostListItem } from '@/api';

export function PostCard({ post, layout = 'vertical' }: { post: PostListItem; layout?: 'vertical' | 'horizontal' }) {
  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={
        isHorizontal
          ? 'surface surface-hover group flex flex-col gap-5 p-5 sm:flex-row'
          : 'surface surface-hover group flex h-full flex-col overflow-hidden'
      }
    >
      <Link
        to={`/blog/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={isHorizontal ? 'shrink-0' : 'block'}
      >
        <Cover
          cover={post.cover}
          className={isHorizontal ? 'h-32 w-full rounded-xl sm:w-44' : 'h-36 w-full rounded-none'}
          iconClassName="text-4xl"
        />
      </Link>

      <div className={isHorizontal ? 'flex flex-1 flex-col' : 'flex flex-1 flex-col p-5'}>
        <div className="flex items-center gap-2 text-xs text-mist-500">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMin} min de lectura</span>
          <span aria-hidden="true">·</span>
          <span>♥ {formatNumber(post.likes)}</span>
        </div>

        <h3 className="mt-2 text-lg leading-snug">
          <Link to={`/blog/${post.slug}`} className="hover:text-react-400">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-mist-400">{post.excerpt}</p>

        <div className="mt-4">
          <TagList tags={post.tags} limit={3} />
        </div>
      </div>
    </article>
  );
}
