'use client';

import { ArrowUpRight, PenLine } from 'lucide-react';
import Image from 'next/image';
import type { KeyboardEvent } from 'react';
import { useId, useRef, useState } from 'react';

import type { NotesResult } from '@/lib/substack';

import { Button } from '@/components/ui/button';

import { noteCategories } from '@/constant/note-categories';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

export default function NotesArchive({
  notes,
  status,
  publicationUrl,
}: NotesResult) {
  const [activeCategory, setActiveCategory] = useState('All');
  const tabId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const categories = [
    'All',
    ...new Set([
      ...noteCategories,
      ...notes.flatMap((note) => note.categories),
    ]),
  ];
  const visibleNotes =
    activeCategory === 'All'
      ? notes
      : notes.filter((note) => note.categories.includes(activeCategory));

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % categories.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + categories.length) % categories.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = categories.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveCategory(categories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section aria-labelledby='latest-notes' className='mt-12'>
      <div
        role='tablist'
        aria-label='Note categories'
        className='mb-8 flex flex-wrap gap-2'
      >
        {categories.map((category, index) => (
          <button
            key={category}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type='button'
            role='tab'
            id={`${tabId}-tab-${index}`}
            aria-selected={activeCategory === category}
            aria-controls={`${tabId}-panel`}
            tabIndex={activeCategory === category ? 0 : -1}
            onClick={() => setActiveCategory(category)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`rounded-full border px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              activeCategory === category
                ? 'border-neutral-300 bg-neutral-300 text-black'
                : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-600 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div
        role='tabpanel'
        id={`${tabId}-panel`}
        aria-labelledby={`${tabId}-tab-${categories.indexOf(activeCategory)}`}
        tabIndex={0}
        className='focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300'
      >
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h2 id='latest-notes' className='text-base font-medium tracking-wide'>
            {activeCategory === 'All' ? 'Latest notes' : activeCategory}
          </h2>
          <p className='text-xs text-neutral-500'>
            {visibleNotes.length} {visibleNotes.length === 1 ? 'note' : 'notes'}
          </p>
        </div>

        {visibleNotes.length > 0 ? (
          <div className='mt-5 divide-y divide-neutral-800'>
            {visibleNotes.map((note) => (
              <article key={note.url}>
                <a
                  href={note.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group flex flex-col gap-6 py-8 sm:flex-row sm:items-start sm:justify-between'
                >
                  <div className='min-w-0 flex-1'>
                    {note.publishedAt && (
                      <time
                        dateTime={note.publishedAt}
                        className='text-xs text-neutral-500'
                      >
                        {dateFormat.format(new Date(note.publishedAt))}
                      </time>
                    )}
                    <p className='mt-3 text-xs tracking-wide text-neutral-300'>
                      {note.categories.join(' · ')}
                    </p>
                    <h3 className='mt-2 font-serif text-2xl font-normal leading-snug text-neutral-100 transition-colors group-hover:text-neutral-300 sm:text-3xl'>
                      {note.title}
                    </h3>
                    {note.excerpt && (
                      <p className='mt-4 max-w-2xl text-sm leading-7 text-neutral-400'>
                        {note.excerpt}
                      </p>
                    )}
                    <span className='mt-5 inline-flex items-center gap-1 text-xs text-neutral-500'>
                      Read on Substack{' '}
                      <ArrowUpRight size={14} aria-hidden='true' />
                    </span>
                  </div>
                  {note.image && (
                    <div className='relative aspect-[3/2] w-full shrink-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 sm:w-44'>
                      <Image
                        src={note.image}
                        alt=''
                        fill
                        sizes='(min-width: 640px) 176px, 100vw'
                        className='object-cover'
                      />
                    </div>
                  )}
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className='relative mt-7 overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-black px-6 py-14 sm:px-12 sm:py-20'>
            <span
              aria-hidden='true'
              className='pointer-events-none absolute -right-1 -top-7 font-serif text-[180px] leading-none text-neutral-800/50'
            >
              “
            </span>
            <div className='relative max-w-lg'>
              <PenLine
                size={26}
                strokeWidth={1.25}
                className='text-neutral-300'
                aria-hidden='true'
              />
              <h3 className='mt-6 font-serif text-3xl font-normal leading-tight sm:text-4xl'>
                {notes.length > 0
                  ? 'A new story belongs here.'
                  : status === 'unavailable'
                  ? 'The notes are taking a little longer to arrive.'
                  : 'The first page is waiting for a story.'}
              </h3>
              <p className='mt-5 text-sm leading-7 text-neutral-400'>
                {notes.length > 0
                  ? `No notes in ${activeCategory} yet. Explore another category for now.`
                  : status === 'unavailable'
                  ? 'Please check back later, or read the latest stories directly on Substack.'
                  : 'No notes have been published yet. New stories will find their home here soon.'}
              </p>
              {notes.length === 0 && publicationUrl && (
                <Button asChild variant='outline' className='mt-7'>
                  <a
                    href={publicationUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Read on Substack{' '}
                    <ArrowUpRight size={16} aria-hidden='true' />
                  </a>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
