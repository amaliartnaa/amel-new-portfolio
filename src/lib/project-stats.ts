export type ProjectStats = { views: number; likes: number; liked: boolean };
export type StatsAction = 'read' | 'view' | 'like' | 'unlike';

const isDevelopment = process.env.NODE_ENV === 'development';
const redisUrl =
  process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// Local development counts in memory, so it never changes the live numbers.
const memory = globalThis as typeof globalThis & {
  projectStats?: Map<string, { views: number; likes: Set<string> }>;
};

export function isStatsConfigured() {
  return isDevelopment || Boolean(redisUrl && redisToken);
}

function recordInMemory(
  slug: string,
  action: StatsAction,
  visitorId: string
): ProjectStats {
  const store = (memory.projectStats ??= new Map());
  const entry = store.get(slug) ?? { views: 0, likes: new Set<string>() };
  store.set(slug, entry);
  if (action === 'view') entry.views += 1;
  if (action === 'like') entry.likes.add(visitorId);
  if (action === 'unlike') entry.likes.delete(visitorId);
  return {
    views: entry.views,
    likes: entry.likes.size,
    liked: entry.likes.has(visitorId),
  };
}

export async function recordAction(
  slug: string,
  action: StatsAction,
  visitorId: string
): Promise<ProjectStats> {
  if (isDevelopment) return recordInMemory(slug, action, visitorId);

  // Preview deployments keep their own counts.
  const prefix = `portfolio:${process.env.VERCEL_ENV ?? 'local'}:${slug}`;
  const viewsKey = `${prefix}:views`;
  const likesKey = `${prefix}:likes`;
  const commands = [
    ...(action === 'view' ? [['INCR', viewsKey]] : []),
    ...(action === 'like' ? [['SADD', likesKey, visitorId]] : []),
    ...(action === 'unlike' ? [['SREM', likesKey, visitorId]] : []),
    ['GET', viewsKey],
    ['SCARD', likesKey],
    ['SISMEMBER', likesKey, visitorId],
  ];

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
  const [views, likes, liked] = results.slice(-3).map(({ result }) => result);
  return {
    views: Number(views ?? 0),
    likes: Number(likes),
    liked: liked === 1,
  };
}
