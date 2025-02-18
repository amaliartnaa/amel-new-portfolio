'use client';

import { motion } from 'motion/react';
import * as React from 'react';
import '@/lib/env';

import Home from '@/components/Home';
import Navbar from '@/components/Navbar';

const stars = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  size: Math.random() * 2 + 1,
  x: Math.random() * 100 + '%',
  y: Math.random() * 100 + '%',
  opacity: Math.random() * 0.5 + 0.5,
}));

export default function HomePage() {
  return (
    <>
      <Navbar />
      <section className='relative bg-black min-h-screen overflow-hidden'>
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
        <Home />
      </section>
    </>
  );
}
