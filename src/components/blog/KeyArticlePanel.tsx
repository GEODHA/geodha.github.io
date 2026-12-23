import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PanelStyle, Post } from '@/lib/blog';

// Every fade stays light from end to end, so ink text keeps well over 7:1.
const FADE: Record<PanelStyle, string> = {
  dawn: 'linear-gradient(115deg, #FFF1C9 0%, #FFD59A 38%, #FFB9A3 68%, #A9DCD6 100%)',
  leaf: 'linear-gradient(135deg, #F1FBF4 0%, #BDEBCF 55%, #7FD6A4 100%)',
  sky: 'linear-gradient(135deg, #F1F6FF 0%, #C3DBFB 55%, #90BFF6 100%)',
  sun: 'linear-gradient(135deg, #FFF9E3 0%, #FFE68F 55%, #FFCE2B 100%)',
};

/** Line art in the panel's lower-right corner. */
function Art({ style }: { style: PanelStyle }) {
  if (style === 'dawn') {
    // A low sun over water, with rings spreading outwards.
    return (
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="200" cy="150" r="52" fill="#FFCE2B" />
        {[80, 112, 146].map((r) => (
          <circle key={r} cx="200" cy="150" r={r} strokeOpacity={0.55 - r / 480} />
        ))}
        <path d="M0 214q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V300H0Z" fill="#6FBFB8" />
        <path d="M60 246q20-11 40 0t40 0 40 0M210 270q20-11 40 0t40 0 40 0" strokeLinecap="round" />
      </g>
    );
  }
  if (style === 'leaf') {
    // The four bins of Bengaluru's segregation rules.
    return (
      <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        {['#1FA75C', '#2C7BE5', '#E5484D', '#161614'].map((fill, i) => (
          <g key={fill} transform={`translate(${28 + i * 92} 0)`}>
            <path d="M6 172h62l-7 110H13Z" fill={fill} />
            <rect x="0" y="154" width="74" height="18" rx="6" fill="#fff" />
            <path d="M27 154v-10h20v10" fill="none" />
          </g>
        ))}
      </g>
    );
  }
  if (style === 'sky') {
    // Ward lines with a report pin.
    return (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path strokeOpacity="0.4" d="M20 270 90 190l80 20 60-70 90 26 70-60M90 190 70 110M170 210l20 90M230 140l-20-90M320 166l20 120" />
        <path d="M230 236c-34-44-50-66-50-92a50 50 0 0 1 100 0c0 26-16 48-50 92Z" fill="#1FA75C" />
        <circle cx="230" cy="144" r="19" fill="#fff" />
      </g>
    );
  }
  // sun: people joined up.
  return (
    <g stroke="currentColor" strokeWidth="3">
      <path fill="none" strokeOpacity="0.5" d="M70 240 160 160 260 220 340 130M160 160l20-90 160 60M260 220l-80-150" />
      {[
        [70, 240, 26, '#fff'],
        [160, 160, 32, '#1FA75C'],
        [260, 220, 28, '#2C7BE5'],
        [340, 130, 34, '#fff'],
        [180, 70, 20, '#E5484D'],
      ].map(([cx, cy, r, fill]) => (
        <circle key={`${cx}`} cx={cx} cy={cy} r={r} fill={String(fill)} />
      ))}
    </g>
  );
}

interface Props {
  post: Post;
  style: PanelStyle;
  /** Full-width version for the first key article. */
  large?: boolean;
}

/** Key article as one big rounded button: colour fade, line art, title. */
const KeyArticlePanel = ({ post, style, large = false }: Props) => (
  <article
    className={cn(
      'group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border-[3px] border-ink text-ink transition-transform',
      'motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5',
      'focus-within:outline focus-within:outline-4 focus-within:outline-offset-4 focus-within:outline-accent',
      large && 'md:min-h-[380px] md:justify-center',
    )}
    style={{ background: FADE[style], boxShadow: 'var(--shadow-offset-6)' }}
  >
    <div className={cn('flex flex-col items-start gap-3 p-6', large && 'gap-4 sm:p-10 md:w-[58%]')}>
      {post.tags[0] && <p className="font-mono text-xs font-bold uppercase tracking-[0.08em]">{post.tags[0]}</p>}
      <h3
        className={cn(
          'font-black leading-[1.08] tracking-[-0.02em]',
          large ? 'text-3xl sm:text-5xl' : 'text-2xl',
        )}
      >
        <Link
          to={`/blog/${post.slug}`}
          className="decoration-[3px] underline-offset-4 outline-none after:absolute after:inset-0 after:z-10 group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className={cn('font-medium text-ink/85', large ? 'text-base sm:text-lg' : 'text-sm')}>{post.summary}</p>
      <span
        aria-hidden
        className="mt-1 inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-paper px-4 py-2 text-sm font-extrabold"
      >
        {post.readingMinutes} min read
        <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
      </span>
    </div>
    <svg
      viewBox="0 0 400 300"
      aria-hidden="true"
      preserveAspectRatio={style === 'dawn' ? 'xMidYMax slice' : 'xMaxYMax meet'}
      className={cn(
        '-z-10 mt-auto block w-full text-ink',
        style === 'dawn' ? 'aspect-[4/3]' : 'h-48 px-5',
        large && 'md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:h-full md:w-1/2',
        // Beside the text, the picture fades in from the left.
        large && 'md:[mask-image:linear-gradient(to_right,transparent,black_45%)]',
      )}
    >
      <Art style={style} />
    </svg>
  </article>
);

export default KeyArticlePanel;
