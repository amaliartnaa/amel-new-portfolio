'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { personalProjects } from '@/data/projects';

import { Badge } from '@/components/ui/badge';

/** The cards stay short, so they show only the first sentence. */
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

export default function SelectedProjects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby='selected-projects'
      className='relative px-6 pb-24 text-white md:px-32 md:pb-32'
    >
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <h2
          id='selected-projects'
          className='scroll-mt-32 text-3xl font-medium'
        >
          Selected projects
        </h2>
        <Link
          href='/projects'
          className='inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white'
        >
          See all projects{' '}
          <ArrowRight size={16} aria-hidden='true' className='text-highlight' />
        </Link>
      </div>
      <ul className='mt-8 grid gap-5 lg:grid-cols-3'>
        {personalProjects.slice(0, 3).map((project, index) => (
          <motion.li
            key={project.slug}
            initial={reduceMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className='group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-card transition-colors hover:border-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
            >
              <div className='relative aspect-video overflow-hidden border-b border-neutral-800'>
                <Image
                  src={project.image}
                  alt=''
                  fill
                  sizes='(min-width: 1024px) 33vw, 100vw'
                  className='object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105'
                />
              </div>
              <div className='flex flex-1 flex-col p-6'>
                <h3 className='text-lg font-semibold'>{project.name}</h3>
                <p className='mt-3 text-sm leading-6 text-neutral-400'>
                  {firstSentence(project.description)}
                </p>
                <div className='mt-auto flex flex-wrap gap-2 pt-5'>
                  {project.tech.slice(0, 3).map((tech) => (
                    <Badge
                      key={tech}
                      variant='outline'
                      className='font-medium text-neutral-400'
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
