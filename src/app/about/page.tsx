'use client';

import { motion } from 'motion/react';
import React from 'react';

import About from '@/components/About';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

const stars = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  size: Math.random() * 2 + 1,
  x: Math.random() * 100 + '%',
  y: Math.random() * 100 + '%',
  opacity: Math.random() * 0.5 + 0.5,
}));

export default function Page() {
  return (
    <>
      <Navbar />
      <main className='relative bg-black text-white flex flex-col justify-center items-start px-10 pt-16 sm:pt-0 lg:px-24 pb-16 min-h-screen overflow-hidden'>
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className='absolute bg-white rounded-full'
            style={{
              width: star.size + 'px',
              height: star.size + 'px',
              top: star.y,
              left: star.x,
              opacity: star.opacity,
            }}
            animate={{
              opacity: [star.opacity, 0.2, star.opacity],
              y: ['0%', '-2%', '0%'],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
        <About />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
