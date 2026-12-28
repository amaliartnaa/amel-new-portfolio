import * as React from 'react';

import { getBlogPosts } from '@/lib/blog';

import ConstellationTransition from '@/components/ConstellationTransition';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Home from '@/components/Home';
import LatestNotes from '@/components/LatestNotes';
import { NightSky } from '@/components/NightSky';
import SelectedProjects from '@/components/SelectedProjects';
import StarField from '@/components/StarField';

export default function HomePage() {
  // Only the summaries of the newest notes are sent to the browser.
  const latestNotes = getBlogPosts()
    .slice(0, 3)
    .map(({ content: _content, ...post }) => post);

  return (
    <>
      <main className='relative isolate bg-background min-h-screen overflow-clip'>
        <NightSky />
        <StarField />
        <Home />
        <ConstellationTransition />
        <SelectedProjects />
        <LatestNotes posts={latestNotes} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
