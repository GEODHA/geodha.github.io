// Downloadable PDFs under Key resources on /blog, from content/resources/*.md.
// The PDFs themselves live in public/resources/. Both are managed in Decap CMS;
// see docs/BLOG.md.

import { parseFrontmatter } from './blogParse';

export interface Resource {
  slug: string;
  title: string;
  summary: string;
  kind: string;
  year?: string;
  size?: string;
  language?: string;
  draft: boolean;
  /** Site path of the PDF, e.g. /resources/report.pdf. */
  file: string;
}

const text = (v: unknown): string => (v === null || v === undefined ? '' : String(v).trim());

export function parseResource(path: string, raw: string): Resource | null {
  const { data } = parseFrontmatter(path, raw);
  const title = text(data.title);
  const file = text(data.file);
  if (!title || !/^\/(?!\/).+\.pdf$/i.test(file)) return null;

  const date = data.date instanceof Date ? data.date.toISOString() : text(data.date);
  return {
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title,
    summary: text(data.summary),
    kind: text(data.kind) || 'PDF',
    year: /^\d{4}/.exec(date)?.[0],
    size: text(data.size) || undefined,
    language: text(data.language) || undefined,
    draft: data.draft === true,
    file,
  };
}

const files = import.meta.glob('/content/resources/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Newest first. Drafts show only while developing locally. */
export const resources: Resource[] = Object.entries(files)
  .map(([path, raw]) => parseResource(path, raw))
  .filter((r): r is Resource => !!r && (import.meta.env.DEV || !r.draft))
  .sort((a, b) => (b.year ?? '').localeCompare(a.year ?? '') || a.title.localeCompare(b.title));
