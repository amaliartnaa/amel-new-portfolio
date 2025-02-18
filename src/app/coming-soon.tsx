'use client';

import { motion } from 'motion/react';
import React from 'react';
import { RxRocket } from 'react-icons/rx';

const stars = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  size: Math.random() * 2 + 1,
  x: Math.random() * 100 + '%',
  y: Math.random() * 100 + '%',
  opacity: Math.random() * 0.5 + 0.5,
}));

export default function ComingSoon() {
  return (
    <main className='relative flex flex-col items-center justify-center min-h-screen bg-black text-white px-6 overflow-hidden'>
      {/* Bintang Animasi */}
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
      <div className='flex items-center gap-3'>
        <h1 className='text-3xl sm:text-5xl font-bold text-center'>
          Coming Soon
        </h1>
        <motion.div
          animate={{
            x: [0, 10, 0],
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: 'easeInOut',
          }}
        >
          <RxRocket size={40} />
        </motion.div>
      </div>
      <p className='text-neutral-400 text-sm text-center sm:text-lg mt-4'>
        I'm working on something amazing. Stay tuned!
      </p>
    </main>
  );
}
