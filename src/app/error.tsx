'use client';

import Link from 'next/link';
import { useEffect } from 'react';

import { SkyGlow } from '@/components/NightSky';
import StarField from '@/components/StarField';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <main className='relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6 py-24 text-center'>
      <SkyGlow />
      <StarField />
      <div className='relative max-w-xl space-y-6'>
        <p className='text-sm font-medium uppercase tracking-[0.3em] text-neutral-500'>
          A small interruption
        </p>
        <h1 className='text-4xl font-medium sm:text-6xl'>
          Let’s give that another try.
        </h1>
        <p className='leading-relaxed text-neutral-400'>
          Something interrupted this page. You can try loading it again or
          return to the start of my portfolio.
        </p>
        <div className='flex flex-wrap justify-center gap-3 pt-2'>
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant='outline'>
            <Link href='/'>Back to home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
