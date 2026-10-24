import Parser from 'rss-parser';

import { categoriesForNote } from '@/constant/note-categories';

export type Note = {
  title: string;
  url: string;
  excerpt: string;
  publishedAt: string | null;
  image?: string;
  categories: string[];
};

export type NotesResult = {
  status: 'unconfigured' | 'ready' | 'unavailable';
  publicationUrl?: string;
  notes: Note[];
};

const parser = new Parser({ timeout: 8000, maxRedirects: 3 });

function httpsUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password)
      return undefined;
    return url;
  } catch {
    return undefined;
  }
}

export function publicationUrl(value?: string) {
  const url = httpsUrl(value?.trim());
  if (!url || (url.pathname !== '/' && url.pathname !== '')) return undefined;
  // A Substack profile is not the publication RSS endpoint.
  if (url.hostname === 'substack.com' || url.hostname === 'www.substack.com')
    return undefined;
  return url.origin;
}

export function notesFromFeed(feed: Parser.Output<Parser.Item>): Note[] {
  const notes: Note[] = [];
  const seen = new Set<string>();
  for (const item of feed.items) {
    const url = httpsUrl(item.link)?.href;
    const title = item.title?.trim();
    if (!url || !title || seen.has(url)) continue;
    seen.add(url);
    const date = item.isoDate || item.pubDate;
    const timestamp = date ? Date.parse(date) : NaN;
    const snippet = (item.contentSnippet || '').replace(/\s+/g, ' ').trim();
    const excerpt =
      snippet.length > 220 ? `${snippet.slice(0, 217).trimEnd()}…` : snippet;
    const image = item.enclosure?.type?.startsWith('image/')
      ? httpsUrl(item.enclosure.url)?.href
      : undefined;
    notes.push({
      title,
      url,
      excerpt,
      publishedAt: Number.isNaN(timestamp)
        ? null
        : new Date(timestamp).toISOString(),
      image,
      categories: categoriesForNote(url, item.categories),
    });
  }
  return notes
    .sort(
      (first, second) =>
        (second.publishedAt ? Date.parse(second.publishedAt) : 0) -
        (first.publishedAt ? Date.parse(first.publishedAt) : 0)
    )
    .slice(0, 12);
}

export async function getSubstackNotes(value?: string): Promise<NotesResult> {
  if (!value?.trim()) return { status: 'unconfigured', notes: [] };
  const url = publicationUrl(value);
  if (!url) return { status: 'unavailable', notes: [] };
  try {
    // Read on the server at build time; browsers do not need a CORS proxy.
    // parseURL also avoids persisting stale posts in Next.js's fetch cache.
    const feed = await parser.parseURL(`${url}/feed`);
    return { status: 'ready', publicationUrl: url, notes: notesFromFeed(feed) };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(
      'Substack notes could not be loaded:',
      error instanceof Error ? error.message : 'Unknown feed error'
    );
    return { status: 'unavailable', publicationUrl: url, notes: [] };
  }
}
