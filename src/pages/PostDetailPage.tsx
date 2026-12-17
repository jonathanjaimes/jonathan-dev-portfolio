import { Link, useParams } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Cover } from '@/components/ui/Cover';
import { MarkdownContent } from '@/components/ui/MarkdownContent';
import { TagList } from '@/components/ui/Badges';
import { ErrorState } from '@/components/ui/States';
import { PostCard } from '@/components/cards/PostCard';
import { formatDate } from '@/lib/format';
import { NotFoundPage } from './NotFoundPage';

export function PostDetailPage() {
  const { slug = '' } = useParams();
  const { data: post, loading, error, reload } = useAsync(
    (signal) => api.fetchPost(slug, signal),
    [slug],
  );

  useDocumentTitle(post?.title);

  if (loading) {
    return (
      <div className="shell py-14">
        <div className="skeleton h-56 w-full" />
        <div className="skeleton mt-8 h-8 w-3/4" />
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

  if (!post) return null;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = encodeURIComponent(post.title);

  return (
    <article className="pb-10">
      <div className="shell pt-10">
        <Link to="/blog" className="btn-subtle -ml-2 px-2">
          ← Volver al blog
        </Link>
      </div>

      <div className="shell mx-auto mt-8 max-w-3xl">
        <Cover cover={post.cover} className="h-48 w-full sm:h-64" iconClassName="text-6xl" decorative={false} />

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mist-500">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>{post.readingMin} min de lectura</span>
            <span>♥ {post.likes}</span>
          </div>

          <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-4 text-base leading-7 text-mist-400">{post.excerpt}</p>

          <div className="mt-6">
            <TagList tags={post.tags} />
          </div>
        </header>

        <hr className="my-10 border-slate-200" />

        <MarkdownContent content={post.body} />

        <footer className="mt-12 flex flex-col gap-6 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span
              className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-react-400 to-violet-accent text-sm font-bold text-ink-950"
              aria-hidden="true"
            >
              JJ
            </span>
            <div>
              <p className="text-sm font-semibold text-mist-100">Jonathan Jaimes</p>
              <p className="text-xs text-mist-500">Senior Frontend & React Native Developer</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              className="btn-ghost"
              href={`https://x.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Compartir en X
            </a>
            <a
              className="btn-ghost"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>

      {post.related.length > 0 && (
        <section className="shell mt-20">
          <h2 className="text-2xl">Artículos relacionados</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {post.related.map((related) => (
              <PostCard key={related.id} post={related} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
