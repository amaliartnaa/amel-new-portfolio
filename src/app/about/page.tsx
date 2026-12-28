import type { Metadata } from 'next';
import React from 'react';

import About from '@/components/About';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import { SkyGlow } from '@/components/NightSky';
import StarField from '@/components/StarField';

export const metadata: Metadata = {
  title: 'About',
};

export default function Page() {
  return (
    <>
      <main className='relative isolate bg-background text-white flex flex-col justify-center items-start px-10 pt-16 sm:pt-0 lg:px-24 pb-16 min-h-screen overflow-hidden'>
        <SkyGlow />
        <StarField /> <About />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
