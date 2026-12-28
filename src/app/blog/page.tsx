import type { Metadata } from 'next';

import { getBlogPosts } from '@/lib/blog';

import BlogList from '@/components/BlogList';
import Footer from '@/components/Footer';
import { SkyGlow } from '@/components/NightSky';
import StarField from '@/components/StarField';

import { blogConfig } from '@/constant/blog';
import { siteConfig } from '@/constant/config';

const url = `${siteConfig.url}/blog/`;

export const metadata: Metadata = {
  title: blogConfig.title,
  description: blogConfig.description,
  alternates: { canonical: url },
  openGraph: {
    title: blogConfig.title,
    description: blogConfig.description,
    url,
    type: 'website',
    images: [
      {
        url: '/share/blog.png',
        width: 1200,
        height: 630,
        alt: blogConfig.title,
      },
    ],
  },
};

export default function BlogPage() {
  // Only the summaries are sent to the browser.
  const posts = getBlogPosts().map(({ content: _content, ...post }) => post);

  return (
    <>
      <main className='relative isolate min-h-screen overflow-hidden'>
        <SkyGlow />
        <StarField />
        <div className='relative mx-auto max-w-[1536px] px-5 pb-24 pt-32 sm:px-10 lg:px-24 lg:pt-40'>
          <h1 className='text-4xl font-medium tracking-tight sm:text-6xl'>
            {blogConfig.title}
          </h1>
          <p className='mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400 sm:text-xl'>
            {blogConfig.description}
          </p>
          <p className='mt-4 max-w-2xl leading-7 text-neutral-500'>
            {blogConfig.disclaimer}
          </p>
          <BlogList posts={posts} />
        </div>
      </main>
      <Footer />
    </>
  );
}
