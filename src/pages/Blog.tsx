// Blog landing page: contribute banner → recent posts → key articles → key
// resources (PDFs from content/resources/).
// Posts come from content/blog/. ?type=<type>|all and ?tag=<tag> switch the
// page to a filtered list of every matching post, key articles included.

import { Link, useSearchParams } from 'react-router-dom';
import { Rss, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { keyArticles, posts, recentPosts, type PanelStyle, type PostType } from '@/lib/blog';
import { CONTACT_EMAIL } from '@/config/community';
import ContributeBanner from '@/components/blog/ContributeBanner';
import KeyArticlePanel from '@/components/blog/KeyArticlePanel';
import KeyResources from '@/components/blog/KeyResources';
import PostCard from '@/components/blog/PostCard';

type Filter = PostType | 'recent' | 'all';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'recent', label: 'Recent' },
  { key: 'newsletter', label: 'Newsletters' },
  { key: 'update', label: 'Updates' },
  { key: 'case-study', label: 'Case studies' },
  { key: 'article', label: 'Articles' },
  { key: 'all', label: 'All posts' },
];

const RECENT_COUNT = 7;
const FALLBACK_PANELS: PanelStyle[] = ['leaf', 'sky', 'sun'];

const focusRing = 'focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent';

const Blog = () => {
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag');
  const typeParam = params.get('type');
  const type: Filter = FILTERS.find((f) => f.key === typeParam)?.key ?? (tag ? 'all' : 'recent');
  const landing = type === 'recent' && !tag;

  const shown = landing
    ? recentPosts.slice(0, RECENT_COUNT)
    : posts.filter((p) => (type === 'all' || type === 'recent' || p.type === type) && (!tag || p.tags.includes(tag)));

  // Types without posts yet stay out of the way, unless linked to directly.
  const filters = FILTERS.filter(
    (f) => f.key === 'recent' || f.key === 'all' || f.key === type || posts.some((p) => p.type === f.key),
  );
  const activeLabel = FILTERS.find((f) => f.key === type)?.label ?? 'All posts';
  const heading = landing ? 'Recent posts' : tag ? `Posts tagged “${tag}”` : activeLabel;

  // A wide lead card, unless the posts already fill one tidy row.
  const lead = shown.length === 1 || shown.length > 3 ? shown[0] : undefined;
  const rest = lead ? shown.slice(1) : shown;

  const setFilter = (key: Filter) => setParams(key === 'recent' ? {} : { type: key }, { replace: true });

  const clearTag = () => {
    const next = new URLSearchParams(params);
    next.delete('tag');
    setParams(next, { replace: true });
  };

  return (
    <main className="min-h-screen bg-background">
      <ContributeBanner />

      <section aria-labelledby="posts-heading" className="py-10 sm:py-14">
        <div className="container space-y-7 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="space-y-2">
              <h2 id="posts-heading" className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">{heading}</h2>
              {landing && (
                <p className="text-foreground/75">Newsletters, what we share on social media, and stories from the ground.</p>
              )}
              <p className="sr-only" role="status">{`${heading}: ${shown.length} ${shown.length === 1 ? 'post' : 'posts'}`}</p>
            </div>
            <a
              href="/blog/rss.xml"
              className={cn('inline-flex items-center gap-1.5 rounded py-1 text-sm font-bold underline underline-offset-4', focusRing)}
            >
              <Rss className="h-4 w-4" aria-hidden /> RSS feed
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter posts">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={type === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  'min-h-11 rounded-full border-[2.5px] border-ink px-4 text-sm font-bold transition-colors',
                  focusRing,
                  type === f.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-tint-yellow',
                )}
              >
                {f.label}
              </button>
            ))}
            {tag && (
              <button
                type="button"
                onClick={clearTag}
                className={cn(
                  'inline-flex min-h-11 items-center gap-1 rounded-full border-[2.5px] border-dashed border-ink bg-tint-blue px-4 text-sm font-bold',
                  focusRing,
                )}
                aria-label={`Remove tag filter ${tag}`}
              >
                Tag: {tag} <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="rounded-3xl border-[3px] border-dashed border-ink/50 p-10 text-center">
              <p className="text-lg font-semibold">Nothing here yet.</p>
              <p className="mt-2 text-foreground/75">
                Have something that belongs here? Write to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary-strong underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          ) : (
            <>
              {lead && <PostCard post={lead} lead />}
              {rest.length > 0 && (
                <div className={cn('grid gap-6 sm:grid-cols-2', shown.length !== 2 && 'lg:grid-cols-3')}>
                  {rest.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {landing && keyArticles.length > 0 && (
        <section aria-labelledby="key-heading" className="border-t-[3px] border-ink bg-paper py-10 sm:py-14">
          <div className="container space-y-7 px-4 sm:px-6 lg:px-8">
            <div className="space-y-2">
              <h2 id="key-heading" className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">Key articles</h2>
              <p className="text-foreground/75">What we believe, how GEODHA works, and where to begin.</p>
            </div>
            <KeyArticlePanel post={keyArticles[0]} style={keyArticles[0].panel ?? 'dawn'} large />
            {keyArticles.length > 1 && (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {keyArticles.slice(1).map((p, i) => (
                  <KeyArticlePanel key={p.slug} post={p} style={p.panel ?? FALLBACK_PANELS[i % FALLBACK_PANELS.length]} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {landing && <KeyResources />}

      <p className="container px-4 py-6 text-sm text-foreground/75 sm:px-6 lg:px-8">
        Part of the GEODHA team?{' '}
        <a href="/cms/" className="font-semibold text-primary-strong underline">Write or edit posts</a>
        {' · '}
        <Link to="/about" className="font-semibold text-primary-strong underline">About GEODHA</Link>
      </p>
    </main>
  );
};

export default Blog;
