'use client';

import { Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import styles from '@/components/AboutAvatar.module.css';

export default function AboutAvatar() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className='relative mx-auto w-full max-w-[320px] self-center lg:max-w-none'>
      <div className='relative isolate aspect-square'>
        <div
          aria-hidden='true'
          className='absolute inset-8 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,130,152,0.12),transparent_70%)]'
        />
        <div
          className={`relative h-full w-full ${styles.character} ${
            paused ? styles.paused : ''
          }`}
        >
          <Image
            src='/images/about/amel-pixel.png'
            alt='A pixel-art Amel wearing a pink pashmina and a white blouse'
            width={1254}
            height={1254}
            sizes='(min-width: 1280px) 360px, 320px'
            priority
            className='h-full w-full object-contain'
          />
          <Image
            src='/images/about/amel-pixel-blink.png'
            alt=''
            aria-hidden='true'
            fill
            sizes='(min-width: 1280px) 360px, 320px'
            priority
            className={`object-contain ${styles.blink}`}
          />
        </div>
      </div>
      <figcaption className='mt-2 flex items-center justify-center gap-3 text-xs text-neutral-500'>
        <span>Its me:p.</span>
        <button
          type='button'
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? 'Play character animation' : 'Pause character animation'
          }
          className='rounded-full border border-neutral-800 p-2 text-neutral-400 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 motion-reduce:hidden'
        >
          {paused ? (
            <Play size={12} aria-hidden='true' />
          ) : (
            <Pause size={12} aria-hidden='true' />
          )}
        </button>
      </figcaption>
    </figure>
  );
}
