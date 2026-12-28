import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getBlogPost, getBlogPosts } from '@/lib/blog';
import { formatDate } from '@/lib/format-date';

import Footer from '@/components/Footer';
import MarkdownContent from '@/components/MarkdownContent';
import { SkyGlow } from '@/components/NightSky';
import NoteTags from '@/components/NoteTags';
import {
  LikePrompt,
  PageStatsBar,
  PageStatsProvider,
} from '@/components/PageStats';
import StarField from '@/components/StarField';

import { siteConfig } from '@/constant/config';

type PageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) notFound();
  const url = `${siteConfig.url}/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.summary,
      url,
      type: 'article',
      publishedTime: post.date,
      images: [
        {
          url: `/share/note-${post.slug}.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <PageStatsProvider key={post.slug} path={`blog/${post.slug}`}>
      <main className='relative isolate min-h-screen overflow-hidden'>
        <SkyGlow />
        <StarField />
        <article className='relative mx-auto max-w-[1536px] px-5 pb-24 pt-32 sm:px-10 lg:px-24 lg:pt-40'>
          <Link
            href='/blog'
            className='inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white'
          >
            <ArrowLeft size={16} aria-hidden='true' /> All notes
          </Link>
          <header className='mt-10 max-w-4xl'>
            <p className='text-xs font-medium uppercase tracking-[0.2em] text-neutral-500'>
              {post.category} ·{' '}
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.draft && ' · Draft'}
            </p>
            <h1 className='mt-5 text-4xl font-medium tracking-tight sm:text-5xl'>
              {post.title}
            </h1>
            <p className='mt-6 text-lg leading-relaxed text-neutral-400 sm:text-xl'>
              {post.summary}
            </p>
            <NoteTags tags={post.tags} />
            <PageStatsBar readingMinutes={post.readingMinutes} />
          </header>
          <div className='mt-12 max-w-4xl border-t border-neutral-800 pt-10'>
            <MarkdownContent content={post.content} />
          </div>
          <LikePrompt message='If you enjoyed this note, you can leave a like.' />
        </article>
      </main>
      <Footer />
    </PageStatsProvider>
  );
}
