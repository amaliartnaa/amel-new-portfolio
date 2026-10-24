import Link from 'next/link';

import StarField from '@/components/StarField';
import { Button } from '@/components/ui/button';

export default function ComingSoon() {
  return (
    <main className='relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32 text-center'>
      <StarField />
      <div className='relative max-w-2xl space-y-6'>
        <p className='text-sm font-medium uppercase tracking-[0.3em] text-neutral-500'>
          Amel’s notebook · Coming soon
        </p>
        <h1 className='text-4xl font-bold sm:text-6xl'>
          Notes from my journey.
        </h1>
        <p className='leading-relaxed text-neutral-400 sm:text-lg'>
          A place for the things I learn, the projects I build, and the
          questions I’m still exploring. My first notes are on their way.
        </p>
        <Button asChild variant='outline'>
          <Link href='/projects'>Explore my projects</Link>
        </Button>
      </div>
    </main>
  );
}
