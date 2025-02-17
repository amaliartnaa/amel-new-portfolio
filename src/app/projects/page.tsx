import React from 'react';

import Navbar from '@/components/Navbar';
// import ComingSoon from '@/app/coming-soon';
import Project from '@/components/Project';

export default function page() {
  return (
    <>
      <Navbar />
      <main className='bg-black text-white flex flex-col justify-center items-start px-10 lg:px-24 pb-16'>
        <Project />
      </main>
    </>
  );
}
