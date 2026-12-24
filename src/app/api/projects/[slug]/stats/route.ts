import { NextResponse } from 'next/server';

import { handleStatsRequest } from '@/lib/stats-handler';

import { personalProjects } from '@/data/projects';

export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  if (!personalProjects.some(({ slug }) => slug === params.slug)) {
    return NextResponse.json({ error: 'Unknown project' }, { status: 404 });
  }
  return handleStatsRequest(request, params.slug);
}
