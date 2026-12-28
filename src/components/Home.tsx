'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Link from 'next/link';
import React, { useRef } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

import EmailLink from '@/components/EmailLink';
import { Mountains } from '@/components/NightSky';
import { Button } from '@/components/ui/button';

import { siteConfig } from '@/constant/config';
import { signatureFont } from '@/constant/fonts';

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
      <Mountains id='opening' className='h-[46%]' />
      <motion.div
        style={reduceMotion ? undefined : { opacity, y }}
        className='relative my-auto flex flex-col gap-12 md:gap-9'
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='justify-between gap-4'
        >
          <h1 className='text-5xl md:text-7xl font-medium'>I'm Amel</h1>
          <p className='mt-4 text-lg'>{siteConfig.intro}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <Button
            variant='outline'
            size='lg'
            className='border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:text-white w-36'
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
          <EmailLink aria-label='Email'>
            <FaEnvelope size={25} className='text-white cursor-pointer' />
          </EmailLink>
        </motion.div>
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { opacity, y }}
        className='relative pt-12 text-center'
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
          className='inline-flex flex-col items-center gap-2 rounded text-neutral-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
        >
          <span
            className={`${signatureFont.className} text-7xl text-white md:text-8xl`}
          >
            Follow the stars
          </span>
          <span>to the things I've built</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
