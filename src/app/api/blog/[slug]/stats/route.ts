import { NextResponse } from 'next/server';

import { getBlogPost } from '@/lib/blog';
import { handleStatsRequest } from '@/lib/stats-handler';

export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  if (!getBlogPost(params.slug)) {
    return NextResponse.json({ error: 'Unknown post' }, { status: 404 });
  }
  return handleStatsRequest(request, `blog:${params.slug}`);
}
