export type PageStats = { views: number; likes: number; liked: boolean };
export type StatsAction = 'read' | 'view' | 'like' | 'unlike';

const isDevelopment = process.env.NODE_ENV === 'development';
const redisUrl =
  process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// Local development counts in memory, so it never changes the live numbers.
const memory = globalThis as typeof globalThis & {
  pageStats?: Map<string, { views: number; likes: Set<string> }>;
};

export function isStatsConfigured() {
  return isDevelopment || Boolean(redisUrl && redisToken);
}

function recordInMemory(
  pageKey: string,
  action: StatsAction,
  visitorId: string
): PageStats {
  const store = (memory.pageStats ??= new Map());
  const entry = store.get(pageKey) ?? { views: 0, likes: new Set<string>() };
  store.set(pageKey, entry);
  if (action === 'view') entry.views += 1;
  if (action === 'like') entry.likes.add(visitorId);
  if (action === 'unlike') entry.likes.delete(visitorId);
  return {
    views: entry.views,
    likes: entry.likes.size,
    liked: entry.likes.has(visitorId),
  };
}

// Preview deployments keep their own counts.
function getKey(pageKey: string, counter: 'views' | 'likes') {
  return `portfolio:${process.env.VERCEL_ENV ?? 'local'}:${pageKey}:${counter}`;
}

async function runCommands(commands: string[][]): Promise<unknown[]> {
  const response = await fetch(`${redisUrl}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken}` },
    body: JSON.stringify(commands),
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Redis returned ${response.status}`);

  const results: { result?: unknown; error?: string }[] = await response.json();
  if (results.some(({ error }) => error)) throw new Error('Redis error');
  return results.map(({ result }) => result);
}

export async function getViews(pageKeys: string[]): Promise<number[]> {
  if (pageKeys.length === 0) return [];
  if (isDevelopment) {
    return pageKeys.map((key) => memory.pageStats?.get(key)?.views ?? 0);
  }
  const results = await runCommands(
    pageKeys.map((key) => ['GET', getKey(key, 'views')])
  );
  return results.map((views) => Number(views ?? 0));
}

export async function recordAction(
  pageKey: string,
  action: StatsAction,
  visitorId: string
): Promise<PageStats> {
  if (isDevelopment) return recordInMemory(pageKey, action, visitorId);

  const viewsKey = getKey(pageKey, 'views');
  const likesKey = getKey(pageKey, 'likes');
  const commands = [
    ...(action === 'view' ? [['INCR', viewsKey]] : []),
    ...(action === 'like' ? [['SADD', likesKey, visitorId]] : []),
    ...(action === 'unlike' ? [['SREM', likesKey, visitorId]] : []),
    ['GET', viewsKey],
    ['SCARD', likesKey],
    ['SISMEMBER', likesKey, visitorId],
  ];

  const results = await runCommands(commands);
  const [views, likes, liked] = results.slice(-3);
  return {
    views: Number(views ?? 0),
    likes: Number(likes),
    liked: liked === 1,
  };
}
