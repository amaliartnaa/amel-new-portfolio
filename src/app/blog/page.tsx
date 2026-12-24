import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { getSubstackNotes } from '@/lib/substack';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import NotesArchive from '@/components/NotesArchive';
import StarField from '@/components/StarField';

import { siteConfig } from '@/constant/config';
import { notesConfig } from '@/constant/notes';

export const metadata: Metadata = {
  title: notesConfig.title,
  description: notesConfig.description,
  alternates: { canonical: `${siteConfig.url}/blog/` },
  robots: { index: true, follow: true },
  openGraph: {
    title: notesConfig.title,
    description: notesConfig.description,
    url: `${siteConfig.url}/blog/`,
    type: 'website',
  },
};

export default async function NotesPage() {
  const { notes, status, publicationUrl } = await getSubstackNotes(
    notesConfig.publicationUrl
  );

  return (
    <>
      <Navbar />
      <main lang='en' className='relative min-h-screen overflow-hidden'>
        <StarField />
        <div className='relative mx-auto max-w-5xl px-6 pb-24 pt-32 sm:px-10 lg:pt-40'>
          <header className='border-b border-neutral-800 pb-12 sm:pb-16'>
            <div className='flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-neutral-300'>
              <span className='h-px w-8 bg-current' aria-hidden='true' />{' '}
              Personal notes
            </div>
            <h1 className='mt-7 font-serif text-5xl font-normal tracking-tight sm:text-7xl'>
              {notesConfig.title}
              <span className='text-neutral-300'>.</span>
            </h1>
            <p className='mt-6 max-w-xl text-lg leading-8 text-neutral-400 sm:text-xl sm:leading-9'>
              {notesConfig.description}
            </p>
            <div className='mt-9 flex flex-wrap items-center justify-between gap-6'>
              <div className='flex items-center gap-3'>
                <span
                  aria-hidden='true'
                  className='flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 font-serif text-xl text-neutral-200'
                >
                  a.
                </span>
                <div>
                  <p className='text-sm text-neutral-200'>
                    {notesConfig.author}
                  </p>
                  <p className='mt-1 text-xs text-neutral-500'>
                    A few stories, from my corner of the world.
                  </p>
                </div>
              </div>
              {publicationUrl && (
                <a
                  href={publicationUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white'
                >
                  Visit Substack <ArrowUpRight size={16} aria-hidden='true' />
                </a>
              )}
            </div>
          </header>

          <NotesArchive
            notes={notes}
            status={status}
            publicationUrl={publicationUrl}
          />

          <div className='mt-12 flex flex-col gap-4 border-t border-neutral-800 pt-7 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between'>
            <p>Books, everyday moments, and passing thoughts.</p>
            <Link
              href='/about'
              className='inline-flex items-center gap-1 transition-colors hover:text-neutral-200'
            >
              About the author <ArrowUpRight size={15} aria-hidden='true' />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
