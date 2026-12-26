'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

import { internshipProjects, personalProjects } from '@/data/projects';

import LaptopPreview from '@/components/LaptopPreview';
import PhonePreview from '@/components/PhonePreview';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const projects = [
  {
    name: 'ISE! 2024',
    description:
      'A website for Information System Expo 2024, an annual event organized by the Information Systems Department of Institut Teknologi Sepuluh Nopember.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: '/images/projects/ise.png',
    imageSize: { width: 1380, height: 793 },
  },
  {
    name: 'AMPP ITS SC',
    description:
      'A website for the branding needs of AMPP ITS Student Chapter. This is my first collaborative project using Next.js',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: '/images/projects/ampp.png',
    imageSize: { width: 1380, height: 793 },
  },
  {
    name: 'Anjemin',
    description:
      'A progressive web app that provides pickup, drop-off, and logistics services for students.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: ['/images/projects/anjemin.png', '/images/projects/anjemin-2.png'],
    imageSize: { width: 1308, height: 2708 },
  },
];

const storyTabs = ['Personal', 'College'] as const;
const tabs = [...storyTabs, 'Contributor', 'Internship'] as const;
type ProjectTab = (typeof tabs)[number];

export default function Project() {
  const [activeTab, setActiveTab] = React.useState<ProjectTab>('Personal');
  React.useEffect(() => {
    const linkedTab = tabs.find(
      (tab) => window.location.hash === `#${tab.toLowerCase()}`
    );
    if (linkedTab) setActiveTab(linkedTab);
  }, []);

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
        className='mb-8 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-1'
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
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              activeTab === tab
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {storyTabs.map((tab) => (
        <div
          key={tab}
          role='tabpanel'
          id={`${tabId}-${tab}-panel`}
          aria-labelledby={`${tabId}-${tab}-tab`}
          hidden={activeTab !== tab}
          tabIndex={0}
        >
          <div className='space-y-6'>
            {personalProjects
              .filter(({ category = 'Personal' }) => category === tab)
              .map((project) => (
                <Card
                  key={project.name}
                  className='grid gap-8 border-neutral-800 bg-black p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
                >
                  <div className='flex min-w-0 flex-col gap-6'>
                    <div className='space-y-3'>
                      <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                        {tab}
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
                      <Button asChild>
                        <Link
                          href={`/projects/${project.slug}`}
                          aria-label={`Behind the Project: ${project.name}`}
                        >
                          Behind the Project
                        </Link>
                      </Button>
                      {project.repository && (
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
                      )}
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
                  {project.phoneScreens ? (
                    <PhonePreview screens={project.phoneScreens} />
                  ) : (
                    <LaptopPreview
                      src={project.image}
                      alt={project.imageAlt}
                      fit={project.imageSize ? 'contain' : 'cover'}
                    />
                  )}
                </Card>
              ))}
          </div>
        </div>
      ))}
      <div
        role='tabpanel'
        id={`${tabId}-Contributor-panel`}
        aria-labelledby={`${tabId}-Contributor-tab`}
        hidden={activeTab !== 'Contributor'}
        tabIndex={0}
      >
        <div className='space-y-6'>
          {projects.map((project) => (
            <Card
              key={project.name}
              className='grid gap-8 border-neutral-800 bg-black p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
            >
              <div className='flex min-w-0 flex-col gap-6'>
                <div className='space-y-3'>
                  <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                    Contributor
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
              </div>
              <div className='flex min-w-0 items-center justify-center gap-4'>
                {Array.isArray(project.image) ? (
                  project.image.map((image, index) => (
                    <div key={image} className='min-w-0 max-w-[170px] flex-1'>
                      <Image
                        src={image}
                        width={project.imageSize.width}
                        height={project.imageSize.height}
                        alt={`${project.name} mobile preview ${index + 1}`}
                        className='h-auto w-full'
                        sizes='(min-width: 640px) 170px, 40vw'
                      />
                    </div>
                  ))
                ) : (
                  <Image
                    src={project.image}
                    width={project.imageSize.width}
                    height={project.imageSize.height}
                    alt={`${project.name} website in a laptop mockup`}
                    className='h-auto w-full'
                    sizes='(min-width: 1024px) 50vw, 100vw'
                  />
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div
        role='tabpanel'
        id={`${tabId}-Internship-panel`}
        aria-labelledby={`${tabId}-Internship-tab`}
        hidden={activeTab !== 'Internship'}
        tabIndex={0}
      >
        <div className='space-y-6'>
          {internshipProjects.map((project) => (
            <Card
              key={project.name}
              className='grid gap-8 border-neutral-800 bg-black p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
            >
              <div className='flex min-w-0 flex-col gap-6'>
                <div className='space-y-3'>
                  <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                    Internship
                  </Badge>
                  <h2 className='text-lg font-bold md:text-2xl'>
                    {project.name}
                  </h2>
                  <p className='text-sm text-neutral-400'>
                    {project.role} · {project.company}
                  </p>
                  <p className='text-sm text-neutral-500'>{project.timeline}</p>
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
                <Button asChild className='w-fit'>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Behind the Project: ${project.name}`}
                  >
                    Behind the Project
                  </Link>
                </Button>
              </div>
              <LaptopPreview src={project.image} alt={project.imageAlt} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
