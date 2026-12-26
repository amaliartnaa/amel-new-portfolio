import { NextResponse } from 'next/server';

import { handleStatsRequest } from '@/lib/stats-handler';

import { storyProjects } from '@/data/projects';

export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  if (!storyProjects.some(({ slug }) => slug === params.slug)) {
    return NextResponse.json({ error: 'Unknown project' }, { status: 404 });
  }
  return handleStatsRequest(request, params.slug);
}
