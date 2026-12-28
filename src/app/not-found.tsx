import type { Metadata } from 'next';
import Link from 'next/link';

import { SkyGlow } from '@/components/NightSky';
import StarField from '@/components/StarField';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className='relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6 py-24 text-center'>
      <SkyGlow />
      <StarField />
      <div className='relative max-w-xl space-y-6'>
        <p className='text-sm font-medium uppercase tracking-[0.3em] text-neutral-500'>
          404 · Off the map
        </p>
        <h1 className='text-4xl font-medium sm:text-6xl'>
          This page drifted away.
        </h1>
        <p className='leading-relaxed text-neutral-400'>
          There’s more to explore in my corner of the web. Head back home or
          take a look at what I’ve been building.
        </p>
        <div className='flex flex-wrap justify-center gap-3 pt-2'>
          <Button asChild>
            <Link href='/'>Back to home</Link>
          </Button>
          <Button asChild variant='outline'>
            <Link href='/projects'>Explore my projects</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
