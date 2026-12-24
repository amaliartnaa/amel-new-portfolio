import { NextResponse } from 'next/server';

import { getBlogPosts } from '@/lib/blog';
import { getViews, isStatsConfigured } from '@/lib/page-stats';

export const dynamic = 'force-dynamic';

/** Returns the view count of every published post, keyed by slug. */
export async function GET() {
  if (!isStatsConfigured()) {
    return NextResponse.json({ error: 'Stats unavailable' }, { status: 503 });
  }

  const slugs = getBlogPosts().map(({ slug }) => slug);
  try {
    const views = await getViews(slugs.map((slug) => `blog:${slug}`));
    return NextResponse.json(
      Object.fromEntries(slugs.map((slug, index) => [slug, views[index]]))
    );
  } catch {
    return NextResponse.json({ error: 'Stats unavailable' }, { status: 502 });
  }
}
