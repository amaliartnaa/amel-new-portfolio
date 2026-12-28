'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import type { BlogPostSummary } from '@/lib/blog';
import { formatDate } from '@/lib/format-date';

/** The newest notes as a simple list, so they look different from the cards. */
export default function LatestNotes({ posts }: { posts: BlogPostSummary[] }) {
  const reduceMotion = useReducedMotion();

  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby='latest-notes'
      className='relative px-6 pb-24 text-white md:px-32 md:pb-32'
    >
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <h2 id='latest-notes' className='scroll-mt-32 text-3xl font-medium'>
          Latest notes
        </h2>
        <Link
          href='/blog'
          className='inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white'
        >
          See all notes{' '}
          <ArrowRight size={16} aria-hidden='true' className='text-highlight' />
        </Link>
      </div>
      <ul className='group/list mt-8 border-t border-neutral-800'>
        {posts.map((post, index) => {
          const cover = post.wideCover ?? post.cover;
          return (
            <motion.li
              key={post.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              className='border-b border-neutral-800'
            >
              <Link
                href={`/blog/${post.slug}`}
                className='group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-3 rounded-sm py-7 transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:grid-cols-[9rem_minmax(0,1fr)_auto] md:gap-x-10 md:py-9 md:group-hover/list:opacity-40 md:hover:!opacity-100'
              >
                <p className='col-span-2 flex gap-x-3 text-sm text-neutral-500 md:col-span-1 md:flex-col md:gap-y-1 md:self-start md:pt-1.5'>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>{post.readingMinutes} min read</span>
                </p>
                <div className='self-start transition-transform duration-300 motion-safe:md:group-hover:translate-x-2'>
                  <h3 className='text-xl font-semibold leading-snug md:text-2xl'>
                    {post.title}
                  </h3>
                  <p className='mt-2 hidden max-w-xl text-sm leading-6 text-neutral-400 sm:block'>
                    {post.summary}
                  </p>
                </div>
                {cover && (
                  <div className='relative aspect-video w-28 overflow-hidden rounded-lg sm:w-44 lg:w-52'>
                    <Image
                      src={cover}
                      alt=''
                      fill
                      sizes='(min-width: 1024px) 208px, 176px'
                      className='object-cover transition-transform duration-500 motion-safe:group-hover:scale-105'
                    />
                  </div>
                )}
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
