import * as React from 'react';

import ConstellationTransition from '@/components/ConstellationTransition';
import Home from '@/components/Home';
import Navbar from '@/components/Navbar';
import SelectedProjects from '@/components/SelectedProjects';
import StarField from '@/components/StarField';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className='relative bg-black min-h-screen overflow-clip'>
        <StarField />
        <Home />
        <ConstellationTransition />
        <SelectedProjects />
      </main>
    </>
  );
}
