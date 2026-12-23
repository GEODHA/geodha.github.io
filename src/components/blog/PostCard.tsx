import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { formatPostDate, type Post } from '@/lib/blog';
import TypeBadge from './TypeBadge';

interface Props {
  post: Post;
  /** Large horizontal layout for the newest post on the index. */
  lead?: boolean;
}

// The title is the only link, stretched over the card, so screen readers
// announce just the title while the whole card stays clickable.
const PostCard = ({ post, lead = false }: Props) => (
  <article
    className={cn(
      'group relative flex h-full flex-col overflow-hidden rounded-3xl border-[3px] border-ink bg-paper transition-transform',
      'motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5',
      'focus-within:outline focus-within:outline-4 focus-within:outline-offset-4 focus-within:outline-accent',
      lead && 'md:flex-row',
    )}
    style={{ boxShadow: 'var(--shadow-offset-4)' }}
  >
    <div
      className={cn(
        'relative shrink-0 overflow-hidden border-ink bg-muted aspect-[16/9] border-b-[3px]',
        lead && 'md:aspect-auto md:min-h-[320px] md:w-1/2 md:border-b-0 md:border-r-[3px]',
      )}
    >
      {post.cover ? (
        // Decorative here: the title right below names the post.
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-stripes-yellow p-6">
          {post.highlights[0] && (
            <p
              className="max-w-xs rounded-2xl border-[3px] border-ink bg-paper px-5 py-4 text-center text-ink"
              style={{ boxShadow: 'var(--shadow-offset-4)' }}
            >
              <span className={cn('block font-black tracking-tight', lead ? 'text-4xl' : 'text-2xl')}>
                {post.highlights[0].value}
              </span>
              <span className={cn('mt-1 text-sm font-semibold', !lead && 'sr-only')}>{post.highlights[0].label}</span>
            </p>
          )}
        </div>
      )}
      {post.draft && (
        <span className="absolute left-3 top-3 rounded-md border-2 border-ink bg-tint-red px-2 py-0.5 text-xs font-bold text-ink">
          Draft (only visible locally)
        </span>
      )}
    </div>

    <div className={cn('flex flex-1 flex-col gap-3 p-5', lead && 'md:justify-center md:p-8')}>
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-foreground/75">
        <TypeBadge type={post.type} />
        {post.issue && <span>Issue #{post.issue}</span>}
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span>{post.readingMinutes} min read</span>
      </div>
      <h3 className={cn('font-black leading-tight tracking-[-0.01em]', lead ? 'text-2xl sm:text-3xl' : 'text-xl')}>
        <Link
          to={`/blog/${post.slug}`}
          className="decoration-[3px] underline-offset-4 outline-none after:absolute after:inset-0 group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      {post.summary && (
        <p className={cn('text-foreground/75', lead ? 'text-base sm:text-lg' : 'text-sm line-clamp-4')}>{post.summary}</p>
      )}
      <p className={cn('pt-1 text-sm font-semibold', !lead && 'mt-auto')}>{post.authors.join(', ')}</p>
    </div>
  </article>
);

export default PostCard;
