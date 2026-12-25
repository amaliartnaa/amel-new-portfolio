'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Mrs_Saint_Delafield } from 'next/font/google';
import Link from 'next/link';
import React, { useRef } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

import { Button } from '@/components/ui/button';

const script = Mrs_Saint_Delafield({ subsets: ['latin'], weight: '400' });

export default function Home() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0.15, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section
      ref={ref}
      className='relative w-full min-h-[85vh] text-white flex flex-col px-6 pb-4 pt-28 md:px-32 md:pt-32'
    >
      <motion.div
        style={reduceMotion ? undefined : { opacity, y }}
        className='my-auto flex flex-col gap-12 md:gap-9'
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='justify-between gap-4'
        >
          <h1 className='text-5xl md:text-7xl font-bold'>I'm Amel</h1>
          <p className='mt-4 text-lg'>
            I work across software development, with a growing focus on data
            analytics.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <Button
            variant='outline'
            size='lg'
            className='bg-black hover:bg-neutral-950 hover:text-white border-neutral-700 w-36'
            asChild
          >
            <Link href='/about'>More about me</Link>
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className='flex flex-row gap-7'
        >
          <Link
            aria-label='GitHub'
            href='https://github.com/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaGithub size={25} className='text-white cursor-pointer' />
          </Link>
          <Link
            aria-label='Instagram'
            href='https://instagram.com/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaInstagram size={25} className='text-white cursor-pointer' />
          </Link>
          <Link
            aria-label='LinkedIn'
            href='https://linkedin.com/in/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaLinkedin size={25} className='text-white cursor-pointer' />
          </Link>
          <a aria-label='Email' href='mailto:amaliaratna41@gmail.com'>
            <FaEnvelope size={25} className='text-white cursor-pointer' />
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { opacity, y }}
        className='pt-12'
      >
        <motion.a
          href='#selected-projects'
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('selected-projects')?.scrollIntoView({
              behavior: reduceMotion ? 'auto' : 'smooth',
            });
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className='inline-flex flex-wrap items-baseline gap-x-5 rounded text-neutral-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
        >
          <span
            className={`${script.className} text-5xl text-white md:text-6xl`}
          >
            Follow the stars
          </span>
          <span>to the things I've built</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
