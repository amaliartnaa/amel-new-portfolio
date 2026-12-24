'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Clock, Eye, Heart } from 'lucide-react';
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import type { ProjectStats, StatsAction } from '@/lib/project-stats';

type StatsContextValue = {
  stats: ProjectStats | null;
  unavailable: boolean;
  isSaving: boolean;
  hasError: boolean;
  toggleLike: () => void;
};

const StatsContext = createContext<StatsContextValue | null>(null);

let sessionVisitorId: string | undefined;

function getVisitorId() {
  try {
    const saved = localStorage.getItem('portfolio-visitor');
    if (saved) return saved;
    const created = crypto.randomUUID();
    localStorage.setItem('portfolio-visitor', created);
    return created;
  } catch {
    // Storage can be blocked. The id then lasts until the page is closed.
    return (sessionVisitorId ??= crypto.randomUUID());
  }
}

/** Counts one view per project for each browser session. */
function isNewView(slug: string) {
  try {
    const key = `portfolio-viewed:${slug}`;
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {
    return true;
  }
  return true;
}

async function sendAction(slug: string, action: StatsAction) {
  const response = await fetch(`/api/projects/${slug}/stats/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, visitorId: getVisitorId() }),
  });
  if (!response.ok) throw new Error('Stats request failed');
  return (await response.json()) as ProjectStats;
}

export function ProjectStatsProvider({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const [stats, setStats] = useState<ProjectStats | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;
    sendAction(slug, isNewView(slug) ? 'view' : 'read')
      .then(setStats)
      .catch(() => setUnavailable(true));
  }, [slug]);

  const toggleLike = async () => {
    if (!stats || isSaving) return;
    const liked = !stats.liked;
    setIsSaving(true);
    setHasError(false);
    setStats({ ...stats, liked, likes: stats.likes + (liked ? 1 : -1) });
    try {
      setStats(await sendAction(slug, liked ? 'like' : 'unlike'));
    } catch {
      setStats(stats);
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <StatsContext.Provider
      value={{ stats, unavailable, isSaving, hasError, toggleLike }}
    >
      {children}
    </StatsContext.Provider>
  );
}

function useProjectStats() {
  const value = useContext(StatsContext);
  if (!value) throw new Error('ProjectStatsProvider is missing');
  return value;
}

const burst = Array.from({ length: 8 }, (_, index) => {
  const angle = (index / 8) * Math.PI * 2;
  return { x: Math.cos(angle) * 26, y: Math.sin(angle) * 26 };
});

function LikeButton() {
  const { stats, isSaving, hasError, toggleLike } = useProjectStats();
  const reduceMotion = useReducedMotion();
  const [justLiked, setJustLiked] = useState(false);
  const liked = stats?.liked ?? false;

  return (
    <span className='inline-flex flex-wrap items-center gap-3'>
      <motion.button
        type='button'
        onClick={() => {
          setJustLiked(!liked);
          toggleLike();
        }}
        disabled={!stats}
        aria-pressed={liked}
        aria-disabled={isSaving}
        aria-label={`Like this project, ${stats?.likes ?? 0} likes`}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60 ${
          liked
            ? 'border-rose-400/60 bg-rose-500/10 text-rose-200'
            : 'border-neutral-700 text-neutral-200 hover:border-neutral-500 hover:bg-neutral-900'
        }`}
      >
        <span className='relative inline-flex'>
          <motion.span
            key={String(liked)}
            initial={
              liked && justLiked && !reduceMotion ? { scale: 0.4 } : false
            }
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}
            className='inline-flex'
          >
            <Heart
              size={18}
              aria-hidden='true'
              className={liked ? 'fill-rose-400 text-rose-400' : undefined}
            />
          </motion.span>
          <AnimatePresence>
            {liked &&
              justLiked &&
              !reduceMotion &&
              burst.map(({ x, y }, index) => (
                <motion.span
                  key={index}
                  aria-hidden='true'
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x, y, opacity: 0, scale: 0.3 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className='pointer-events-none absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-rose-400'
                />
              ))}
          </AnimatePresence>
        </span>
        {liked ? 'Liked' : 'Like'}
        <span className='tabular-nums'>
          {stats ? stats.likes.toLocaleString('en-US') : '–'}
        </span>
      </motion.button>
      <span role='status' className='text-sm text-neutral-400'>
        {hasError && 'Your like could not be saved. Please try again.'}
      </span>
    </span>
  );
}

export function ProjectStatsBar({
  readingMinutes,
}: {
  readingMinutes: number;
}) {
  const { stats, unavailable } = useProjectStats();

  return (
    <div className='mt-7 flex flex-wrap items-center gap-x-5 gap-y-3'>
      <span className='inline-flex items-center gap-2 text-sm text-neutral-400'>
        <Clock size={18} aria-hidden='true' />
        {readingMinutes} min read
      </span>
      {!unavailable && (
        <>
          <span className='inline-flex items-center gap-2 text-sm text-neutral-400'>
            <Eye size={18} aria-hidden='true' />
            <span className='tabular-nums'>
              {stats ? stats.views.toLocaleString('en-US') : '–'}
            </span>
            {stats?.views === 1 ? 'view' : 'views'}
          </span>
          <LikeButton />
        </>
      )}
    </div>
  );
}

export function ProjectLikePrompt() {
  const { unavailable } = useProjectStats();
  if (unavailable) return null;

  return (
    <div className='mt-20 flex flex-col items-start justify-between gap-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:flex-row sm:items-center'>
      <div>
        <h2 className='text-lg font-semibold'>Thank you for reading</h2>
        <p className='mt-1 text-sm leading-7 text-neutral-400'>
          If you enjoyed the story behind this project, you can leave a like.
        </p>
      </div>
      <LikeButton />
    </div>
  );
}
