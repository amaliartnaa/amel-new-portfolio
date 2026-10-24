import type { Metadata } from 'next';
import React from 'react';

import About from '@/components/About';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';

export const metadata: Metadata = {
  title: 'About',
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className='relative bg-black text-white flex flex-col justify-center items-start px-10 pt-16 sm:pt-0 lg:px-24 pb-16 min-h-screen overflow-hidden'>
        <StarField /> <About />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
