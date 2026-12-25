'use client';

import { Clock, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

import type { BlogPostSummary } from '@/lib/blog';
import { formatDate } from '@/lib/format-date';

import NoteTags from '@/components/NoteTags';
import { Badge } from '@/components/ui/badge';

import { type BlogCategory, blogCategories } from '@/constant/blog';

export default function BlogList({ posts }: { posts: BlogPostSummary[] }) {
  const [selected, setSelected] = useState<BlogCategory | 'All'>('All');
  const [views, setViews] = useState<Record<string, number>>({});
  const hasPosts = posts.length > 0;

  useEffect(() => {
    if (!hasPosts) return;
    // The cards stay useful without the counts, so a failure is ignored.
    fetch('/api/blog/views/')
      .then((response) => (response.ok ? response.json() : {}))
      .then(setViews)
      .catch(() => undefined);
  }, [hasPosts]);

  const visiblePosts = posts.filter(
    ({ category }) => selected === 'All' || category === selected
  );

  if (!hasPosts) {
    return (
      <p className='mt-12 rounded-2xl border border-neutral-800 p-8 text-neutral-400'>
        The first note is still being written. Please come back soon.
      </p>
    );
  }

  return (
    <>
      <div
        role='group'
        aria-label='Filter notes by category'
        className='mt-12 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-1'
      >
        {(['All', ...blogCategories] as const).map((category) => (
          <button
            key={category}
            type='button'
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4 ${
              selected === category
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {visiblePosts.length === 0 && (
        <p className='mt-8 text-neutral-400'>
          There are no notes in {selected} yet.
        </p>
      )}
      <ul className='mt-8 grid gap-5 md:grid-cols-2'>
        {visiblePosts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className='flex h-full flex-col rounded-2xl border border-neutral-800 bg-neutral-950 p-6 transition-colors hover:border-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
            >
              <div className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-5'>
                <div>
                  <span className='flex flex-wrap gap-2'>
                    <Badge variant='secondary'>{post.category}</Badge>
                    {post.draft && <Badge variant='outline'>Draft</Badge>}
                  </span>
                  <h2 className='mt-4 text-xl font-semibold'>{post.title}</h2>
                  <p className='mt-3 text-sm leading-6 text-neutral-400'>
                    {post.summary}
                  </p>
                </div>
                {post.cover && (
                  <div className='relative w-28 overflow-hidden rounded-xl border border-neutral-800 lg:w-36'>
                    <Image
                      src={post.cover}
                      alt=''
                      fill
                      sizes='(min-width: 1024px) 170px, 132px'
                      className='object-cover'
                    />
                  </div>
                )}
              </div>
              <NoteTags tags={post.tags} />
              <p className='mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-sm text-neutral-500'>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className='inline-flex items-center gap-1.5'>
                  <Clock size={15} aria-hidden='true' />
                  {post.readingMinutes} min read
                </span>
                {views[post.slug] !== undefined && (
                  <span className='inline-flex items-center gap-1.5'>
                    <Eye size={15} aria-hidden='true' />
                    {views[post.slug].toLocaleString('en-US')}{' '}
                    {views[post.slug] === 1 ? 'view' : 'views'}
                  </span>
                )}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
