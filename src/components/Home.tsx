'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <section className='relative w-full min-h-screen text-white flex flex-row justify-between items-center p-6 md:p-32'>
      <div className='flex flex-col gap-12 md:gap-9'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='justify-between gap-4'
        >
          <h1 className='text-5xl md:text-7xl font-bold'>I'm Amel</h1>
          <p className='mt-4 text-lg'>
            A curious learner, aspiring Software Engineer from Indonesia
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
        </motion.div>
      </div>
    </section>
  );
}
