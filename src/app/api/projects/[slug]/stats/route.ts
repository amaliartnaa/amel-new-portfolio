import { NextResponse } from 'next/server';

import {
  type StatsAction,
  isStatsConfigured,
  recordAction,
} from '@/lib/project-stats';

import { personalProjects } from '@/data/projects';

export const dynamic = 'force-dynamic';

const actions: StatsAction[] = ['read', 'view', 'like', 'unlike'];
const visitorIdPattern = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  if (!personalProjects.some(({ slug }) => slug === params.slug)) {
    return NextResponse.json({ error: 'Unknown project' }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const action = actions.find((item) => item === body?.action);
  const visitorId = body?.visitorId;
  if (
    !action ||
    typeof visitorId !== 'string' ||
    !visitorIdPattern.test(visitorId)
  ) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!isStatsConfigured()) {
    return NextResponse.json({ error: 'Stats unavailable' }, { status: 503 });
  }

  try {
    return NextResponse.json(
      await recordAction(params.slug, action, visitorId)
    );
  } catch {
    return NextResponse.json({ error: 'Stats unavailable' }, { status: 502 });
  }
}
