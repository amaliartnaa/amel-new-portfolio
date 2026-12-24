import { NextResponse } from 'next/server';

import {
  type StatsAction,
  isStatsConfigured,
  recordAction,
} from '@/lib/page-stats';

const actions: StatsAction[] = ['read', 'view', 'like', 'unlike'];
const visitorIdPattern = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** `pageKey` names the counter in the store. Check that the page exists first. */
export async function handleStatsRequest(request: Request, pageKey: string) {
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
    return NextResponse.json(await recordAction(pageKey, action, visitorId));
  } catch {
    return NextResponse.json({ error: 'Stats unavailable' }, { status: 502 });
  }
}
