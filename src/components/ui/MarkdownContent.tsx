import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownContentProps {
  content: string;
  className?: string;
}

/**
 * Renderiza el markdown de tutoriales, artículos y casos de estudio.
 * GFM aporta tablas, listas de tareas y autolinks.
 */
export function MarkdownContent({ content, className }: MarkdownContentProps) {
  return (
    <div className={className ?? 'prose-rn'}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children, ...props }) => (
            <a href={href} target="_blank" rel="noreferrer noopener" {...props}>
              {children}
            </a>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
