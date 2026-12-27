import { Caveat } from 'next/font/google';
import Image from 'next/image';

import type { StoryImage } from '@/data/project-stories';

const handwriting = Caveat({ subsets: ['latin'], weight: '500' });

export const isPortrait = (image: StoryImage) => image.width < image.height;

/** The photo and its written note, if it has one, without the paper around them. */
export function PrintedPhotoContent({ image }: { image: StoryImage }) {
  return (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={isPortrait(image) ? '240px' : '380px'}
        className='h-auto w-full'
      />
      {image.caption && (
        <span
          className={`${handwriting.className} mt-3 block px-1 text-center text-xl leading-6 text-neutral-800`}
        >
          {image.caption}
        </span>
      )}
    </>
  );
}

/** A photo that looks like a print, with a white border and a written note. */
export default function PrintedPhoto({ image }: { image: StoryImage }) {
  return (
    <a
      href={image.src}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={`Open full photo: ${image.alt}`}
      className={`block w-full bg-[#f7f7f5] p-2.5 pb-4 shadow-[0_12px_32px_rgba(255,255,255,0.08)] transition-transform duration-300 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 motion-reduce:transition-none ${
        isPortrait(image) ? 'max-w-[220px] rotate-1' : 'max-w-[360px] -rotate-1'
      }`}
    >
      <PrintedPhotoContent image={image} />
    </a>
  );
}
