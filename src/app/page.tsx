import * as React from 'react';

import Home from '@/components/Home';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className='relative bg-black min-h-screen overflow-hidden'>
        <StarField /> <Home />
      </main>
    </>
  );
}
