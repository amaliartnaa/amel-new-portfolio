'use client';

import { useEffect, useState } from 'react';

import type { StoryImage } from '@/data/project-stories';

import { isPortrait, PrintedPhotoContent } from '@/components/PrintedPhoto';

// How each photo lies in the pile, from the front to the back.
const positions = [
  'z-40 -translate-x-3 -rotate-2 sm:-translate-x-8',
  'z-30 translate-x-5 rotate-6 hover:translate-x-8 sm:translate-x-16 sm:hover:translate-x-20',
  'z-20 translate-x-7 rotate-[10deg] hover:translate-x-10 sm:translate-x-24 sm:hover:translate-x-28',
  'z-10 translate-x-9 rotate-[14deg] hover:translate-x-12 sm:translate-x-32 sm:hover:translate-x-36',
];

// The top photo while it is being pulled off the pile.
const pulledOut =
  'z-50 -translate-x-[80%] -translate-y-3 -rotate-12 sm:-translate-x-[95%]';
const pullDuration = 380;

/**
 * Printed photos in a pile, like sheets of paper. Selecting the pile pulls the
 * top photo to the side, then slides it under the others.
 */
export default function PhotoStack({ images }: { images: StoryImage[] }) {
  const [front, setFront] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const next = (front + 1) % images.length;

  useEffect(() => {
    if (!isPulling) return;

    const timer = window.setTimeout(() => {
      setFront(next);
      setIsPulling(false);
    }, pullDuration);

    return () => window.clearTimeout(timer);
  }, [isPulling, next]);

  const showNext = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFront(next);
    } else {
      setIsPulling(true);
    }
  };

  return (
    <div className='flex flex-col items-center'>
      <div className='grid w-full max-w-4xl place-items-center overflow-hidden px-2 py-8'>
        {images.map((image, index) => {
          const isFront = index === front;
          // The others move up while the top photo is being pulled out.
          const top = isPulling ? next : front;
          const depth = (index - top + images.length) % images.length;
          const position =
            isPulling && isFront
              ? pulledOut
              : positions[Math.min(depth, positions.length - 1)];

          return (
            <button
              key={image.src}
              type='button'
              onClick={showNext}
              tabIndex={isFront ? 0 : -1}
              aria-hidden={!isFront}
              aria-label={`${image.alt}. Show the next photo`}
              className={`col-start-1 row-start-1 w-full bg-[#f7f7f5] p-2.5 pb-4 shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition-[transform,filter] duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 motion-reduce:transition-none ${
                isPortrait(image) ? 'max-w-[220px]' : 'max-w-[300px]'
              } ${position} ${
                isFront || depth === 0
                  ? ''
                  : 'brightness-[0.65] hover:brightness-90'
              }`}
            >
              <PrintedPhotoContent image={image} />
            </button>
          );
        })}
      </div>
      <p className='text-sm text-neutral-500' aria-live='polite'>
        Tap the photos to switch · {front + 1} of {images.length}
      </p>
    </div>
  );
}
