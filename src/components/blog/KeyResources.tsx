import { useRef, useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { resources, type Resource } from '@/lib/resources';
import ResourcePreview from './ResourcePreview';

const TINTS = ['bg-tint-green', 'bg-tint-blue', 'bg-tint-yellow', 'bg-tint-red'];

const btn =
  'inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-[2.5px] border-ink px-4 text-sm font-extrabold ' +
  'transition-colors hover:bg-tint-yellow focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** Phones and tablets show PDFs best in their own viewer, not inside a page. */
const canEmbedPdf = () => navigator.pdfViewerEnabled !== false && !window.matchMedia('(pointer: coarse)').matches;

/** PDFs to read or share: preview in the page, or download. */
const KeyResources = () => {
  const [open, setOpen] = useState<Resource | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const embed = canEmbedPdf();
  if (resources.length === 0) return null;

  return (
    <section aria-labelledby="resources-heading" className="border-t-[3px] border-ink bg-background py-10 sm:py-14">
      <div className="container space-y-7 px-4 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h2 id="resources-heading" className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">Key resources</h2>
          <p className="text-foreground/75">Guides and charts to read, print and share.</p>
        </div>
        <ul className="grid gap-6 lg:grid-cols-2">
          {resources.map((r, i) => (
            <li
              key={r.slug}
              className="flex overflow-hidden rounded-3xl border-[3px] border-ink bg-paper text-ink"
              style={{ boxShadow: 'var(--shadow-offset-4)' }}
            >
              <div
                aria-hidden
                className={`hidden w-36 shrink-0 items-center justify-center border-r-[3px] border-ink sm:flex ${TINTS[i % TINTS.length]}`}
              >
                <svg viewBox="0 0 80 104" className="w-20" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M4 4h50l22 22v74H4Z" fill="#fff" />
                  <path d="M54 4v22h22" fill="#FFCE2B" />
                  <path d="M16 78h36M16 89h24" fill="none" strokeOpacity="0.45" />
                  <text x="15" y="60" fontSize="22" fontWeight="900" fill="currentColor" stroke="none">PDF</text>
                </svg>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
                <p className="font-mono text-xs font-bold text-ink/75">
                  {[r.kind, r.year, r.language, r.size && `PDF, ${r.size}`].filter(Boolean).join(' · ')}
                  {r.draft && <span className="ml-2 inline-block rounded-md border-2 border-ink bg-tint-red px-2 py-0.5 text-ink">Draft (only visible locally)</span>}
                </p>
                <h3 className="text-xl font-black leading-tight tracking-[-0.01em]">{r.title}</h3>
                <p className="text-sm text-ink/80">{r.summary}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-1">
                  {embed ? (
                    <button type="button" aria-haspopup="dialog" onClick={(e) => { openerRef.current = e.currentTarget; setOpen(r); }} className={`${btn} bg-paper`}>
                      <Eye className="h-4 w-4" aria-hidden /> Preview<span className="sr-only"> {r.title}</span>
                    </button>
                  ) : (
                    <a href={r.file} target="_blank" rel="noopener noreferrer" className={`${btn} bg-paper`}>
                      <Eye className="h-4 w-4" aria-hidden /> Preview<span className="sr-only"> {r.title} (opens in a new tab)</span>
                    </a>
                  )}
                  <a href={r.file} download className={`${btn} bg-secondary`}>
                    <Download className="h-4 w-4" aria-hidden /> Download<span className="sr-only"> {r.title}</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ResourcePreview resource={open} onClose={() => setOpen(null)} openerRef={openerRef} />
    </section>
  );
};

export default KeyResources;
