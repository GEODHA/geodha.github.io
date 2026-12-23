import type { RefObject } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Download, ExternalLink, X } from 'lucide-react';
import type { Resource } from '@/lib/resources';

const btn =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[2.5px] border-ink px-4 text-sm font-extrabold ' +
  'focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent';

interface Props {
  resource: Resource | null;
  onClose: () => void;
  /** Button that opened the preview; keyboard focus goes back to it. */
  openerRef: RefObject<HTMLButtonElement>;
}

/** Full-window PDF viewer. The PDF loads only once this is opened. */
const ResourcePreview = ({ resource: r, onClose, openerRef }: Props) => {
  return (
    <Dialog.Root open={!!r} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {/* Above the sticky site navigation (z-2000). */}
        <Dialog.Overlay className="fixed inset-0 z-[2100] bg-ink/80" />
        {r && (
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              openerRef.current?.focus();
            }}
            className="fixed inset-2 z-[2101] mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border-[3px] border-ink bg-paper text-ink outline-none sm:inset-6"
          >
            <div className="flex flex-wrap items-center gap-3 border-b-[3px] border-ink p-3 sm:p-4">
              <Dialog.Title className="min-w-0 flex-1 text-lg font-black leading-tight sm:text-xl">{r.title}</Dialog.Title>
              <Dialog.Close className={`${btn} order-1 w-11 !px-0 sm:order-3`} aria-label="Close preview">
                <X className="h-5 w-5" aria-hidden />
              </Dialog.Close>
              <div className="order-2 flex w-full gap-2 sm:w-auto">
                <a href={r.file} target="_blank" rel="noopener noreferrer" className={`${btn} flex-1 bg-paper`}>
                  <ExternalLink className="h-4 w-4" aria-hidden /> New tab
                  <span className="sr-only">: open {r.title}</span>
                </a>
                <a href={r.file} download className={`${btn} flex-1 bg-secondary`}>
                  <Download className="h-4 w-4" aria-hidden /> Download
                  <span className="sr-only"> {r.title}</span>
                </a>
              </div>
            </div>
            <div className="relative flex-1 bg-muted">
              <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-semibold">Loading preview…</p>
              <iframe src={r.file} title={`Preview of ${r.title}`} className="absolute inset-0 h-full w-full" />
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ResourcePreview;
