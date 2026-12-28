import type { Metadata } from 'next';
import React from 'react';

import Footer from '@/components/Footer';
import { SkyGlow } from '@/components/NightSky';
import Project from '@/components/Project';
import StarField from '@/components/StarField';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function Page() {
  return (
    <>
      <main className='relative isolate bg-background text-white flex flex-col justify-center items-start px-10 lg:px-24 pb-16 min-h-screen overflow-hidden'>
        <SkyGlow />
        <StarField /> <Project />
      </main>
      <Footer />
    </>
  );
}
