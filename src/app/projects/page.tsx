import type { Metadata } from 'next';
import React from 'react';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Project from '@/components/Project';
import StarField from '@/components/StarField';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className='relative bg-black text-white flex flex-col justify-center items-start px-10 lg:px-24 pb-16 min-h-screen overflow-hidden'>
        <StarField /> <Project />
      </main>
      <Footer />
    </>
  );
}
