import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_COMMUNITY_URL } from '@/config/community';

const IDEAS = [
  { title: 'A story from your street', body: 'A blackspot that got fixed, or one that keeps coming back.', tone: 'bg-tint-green' },
  { title: 'Something that worked', body: 'Composting, segregation or a pickup system others could copy.', tone: 'bg-tint-blue' },
  { title: 'A skill', body: 'Writing, photos, design, translation or data.', tone: 'bg-tint-red' },
];

const pitch = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Blog contribution')}`;

const focus = 'focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink';

const ContributeBanner = () => (
  <section aria-labelledby="contribute-heading" className="border-b-[3px] border-ink bg-secondary text-ink">
    <div className="container grid items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-8">
      <div className="space-y-5">
        <h1 className="!font-mono text-sm !font-bold uppercase !tracking-[0.08em]">GEODHA Blog</h1>
        <h2 id="contribute-heading" className="text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Interested to contribute?
        </h2>
        <p className="max-w-xl text-lg font-medium">
          This blog is written by the people working on cleaner cities. You don't need to be a writer: send a few lines and
          a photo, and we'll help shape it.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href={pitch} className={`btn-poster inline-flex items-center justify-center gap-2 bg-ink text-paper ${focus}`}>
            <Mail className="h-5 w-5" aria-hidden /> Email us your idea
          </a>
          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-poster inline-flex items-center justify-center gap-2 bg-paper text-ink ${focus}`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> Join on WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <ul className="hidden gap-3 sm:grid sm:grid-cols-3 lg:grid-cols-1" aria-label="Ways to contribute">
        {IDEAS.map((i) => (
          <li
            key={i.title}
            className={`rounded-2xl border-[3px] border-ink p-4 lg:odd:mr-10 lg:even:ml-10 ${i.tone}`}
            style={{ boxShadow: 'var(--shadow-offset-4)' }}
          >
            <p className="text-lg font-black leading-tight">{i.title}</p>
            <p className="mt-1 text-sm font-medium">{i.body}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ContributeBanner;
