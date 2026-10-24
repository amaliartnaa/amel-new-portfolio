'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type PersonalProject = {
  name: string;
  description: string;
  tech: string[];
  repository: string;
  isPrivate: boolean;
  website?: string;
  image: string;
  imageAlt: string;
};

const personalProjects: PersonalProject[] = [
  {
    name: 'Antara Halaman',
    description:
      'A personal reading journal with a night-garden theme. Organize novels by genre, track reading progress, and explore book details in an interactive reader. A Gemini-powered reading companion supports book discussions, mood-based recommendations, and summaries.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Go',
      'GORM',
      'SQLite',
      'Gemini API',
    ],
    repository: 'https://github.com/amaliartnaa/antara-halaman',
    isPrivate: true,
    website: 'https://antarahalaman.netlify.app/',
    image: '/images/projects/antara-halaman.jpg',
    imageAlt:
      'Antara Halaman website homepage with a night garden, moon, and reading mood selector',
  },
  {
    name: 'SEA Catering',
    description:
      'A full-stack healthy meal subscription platform built for the Software Engineering Academy program at COMPFEST 17, Universitas Indonesia. Users can explore meal plans, customize subscriptions, and manage them through a personal dashboard. An admin dashboard provides business metrics and interactive charts.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Prisma',
      'PostgreSQL',
      'Supabase',
      'Recharts',
    ],
    repository: 'https://github.com/amaliartnaa/sea-catering',
    isPrivate: false,
    website: 'https://cateringsea.vercel.app/',
    image: '/images/projects/sea-catering.jpg',
    imageAlt:
      'SEA Catering website homepage showing healthy meal subscriptions and a food banner',
  },
];

const projects = [
  {
    name: 'ISE! 2024',
    description:
      'A website for Information System Expo 2024, an annual event organized by the Information Systems Department of Institut Teknologi Sepuluh Nopember.',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    image: '/images/projects/ise.png',
    imageSize: { width: 400, height: 300 },
  },
  {
    name: 'AMPP ITS SC',
    description:
      'A website for the branding needs of AMPP ITS Student Chapter. This is my first collaborative project using Next.js',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    image: '/images/projects/ampp.png',
    imageSize: { width: 400, height: 300 },
  },
  {
    name: 'Anjemin',
    description:
      'A progressive web app that provides pickup, drop-off, and logistics services for students.',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    image: ['/images/projects/anjemin.png', '/images/projects/anjemin-2.png'],
    imageSize: { width: 170, height: 100 },
  },
];

const tabs = ['Personal', 'Contributor'] as const;
type ProjectTab = (typeof tabs)[number];

export default function Project() {
  const [activeTab, setActiveTab] = React.useState<ProjectTab>('Contributor');
  const tabId = React.useId();
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveTab(tabs[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section className='w-full mt-40'>
      <motion.h1
        className='text-4xl font-bold mb-8'
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        My Projects
      </motion.h1>
      <div
        role='tablist'
        aria-label='Project categories'
        className='mb-8 inline-flex max-w-full gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-1'
      >
        {tabs.map((tab, index) => (
          <button
            key={tab}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type='button'
            role='tab'
            id={`${tabId}-${tab}-tab`}
            aria-controls={`${tabId}-${tab}-panel`}
            aria-selected={activeTab === tab}
            tabIndex={activeTab === tab ? 0 : -1}
            onClick={() => setActiveTab(tab)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              activeTab === tab
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div
        role='tabpanel'
        id={`${tabId}-Personal-panel`}
        aria-labelledby={`${tabId}-Personal-tab`}
        hidden={activeTab !== 'Personal'}
        tabIndex={0}
      >
        <div className='space-y-6'>
          {personalProjects.map((project) => (
            <Card
              key={project.name}
              className='grid gap-8 border-neutral-800 bg-black p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
            >
              <div className='flex min-w-0 flex-col gap-6'>
                <div className='space-y-3'>
                  <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                    Personal
                  </Badge>
                  <h2 className='text-lg font-bold md:text-2xl'>
                    {project.name}
                  </h2>
                </div>
                <p className='leading-relaxed text-neutral-300'>
                  {project.description}
                </p>
                <div className='flex flex-wrap gap-2'>
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant='secondary'>
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className='flex flex-wrap gap-3'>
                  <Button
                    asChild
                    variant='outline'
                    className='w-fit border-neutral-700 bg-black hover:bg-neutral-900 hover:text-white'
                  >
                    <a
                      aria-label={`View ${project.name} on GitHub${
                        project.isPrivate ? ' (private repository)' : ''
                      }`}
                      href={project.repository}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      <FaGithub aria-hidden='true' />
                      GitHub{project.isPrivate ? ' (private)' : ''}
                    </a>
                  </Button>
                  {project.website && (
                    <Button
                      asChild
                      variant='outline'
                      className='w-fit border-neutral-700 bg-black hover:bg-neutral-900 hover:text-white'
                    >
                      <a
                        href={project.website}
                        aria-label={`Visit ${project.name} website`}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        Visit Website <span aria-hidden='true'>↗</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <div className='overflow-hidden rounded-xl border border-neutral-800'>
                <Image
                  src={project.image}
                  width={1280}
                  height={900}
                  alt={project.imageAlt}
                  className='h-auto w-full'
                  sizes='(min-width: 1024px) 50vw, 100vw'
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div
        role='tabpanel'
        id={`${tabId}-Contributor-panel`}
        aria-labelledby={`${tabId}-Contributor-tab`}
        hidden={activeTab !== 'Contributor'}
        tabIndex={0}
      >
        <div className='flex flex-col gap-6'>
          {projects.map((project, index) => (
            <div key={index} className='flex flex-row lg:gap-10 items-center'>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className='flex min-w-0 flex-1'
              >
                <Card
                  key={index}
                  className='bg-black text-white border border-neutral-800 p-4 flex w-full'
                >
                  <div className='flex min-w-0 flex-1 flex-col gap-8 p-2 sm:p-4'>
                    <div className='space-y-3'>
                      <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                        Contributor
                      </Badge>
                      <h2 className='text-lg font-bold md:text-2xl'>
                        {project.name}
                      </h2>
                    </div>
                    <p>{project.description}</p>
                    <div className='flex items-center justify-center gap-4 lg:hidden'>
                      {Array.isArray(project.image) ? (
                        project.image.map((image, index) => (
                          <motion.div
                            key={image}
                            className='min-w-0 flex-1'
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                          >
                            <Image
                              key={index}
                              src={image}
                              width={project.imageSize.width}
                              height={project.imageSize.height}
                              alt={project.name}
                              className='h-auto w-full min-w-0'
                            />
                          </motion.div>
                        ))
                      ) : (
                        <motion.div
                          initial={{ x: 100, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Image
                            src={project.image}
                            width={project.imageSize.width}
                            height={project.imageSize.height}
                            alt={project.name}
                            className='h-auto w-full min-w-0'
                          />
                        </motion.div>
                      )}
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {project.tech.map((tech, i) => (
                        <Badge key={i} variant='secondary'>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
              {Array.isArray(project.image) ? (
                project.image.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Image
                      key={index}
                      src={image}
                      width={project.imageSize.width}
                      height={project.imageSize.height}
                      alt={project.name}
                      className='hidden lg:flex'
                    />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Image
                    src={project.image}
                    width={project.imageSize.width}
                    height={project.imageSize.height}
                    alt={project.name}
                    className='hidden lg:flex'
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
