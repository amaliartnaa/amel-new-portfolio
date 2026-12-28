'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaGithub } from 'react-icons/fa';

import { internshipProjects, personalProjects } from '@/data/projects';

import LaptopPreview from '@/components/LaptopPreview';
import PhonePreview from '@/components/PhonePreview';
import TechSearch from '@/components/TechSearch';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const projects = [
  {
    name: 'ISE! 2024',
    description:
      'A website for Information System Expo 2024, an annual event organized by the Information Systems Department of Institut Teknologi Sepuluh Nopember.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: '/images/projects/ise.webp',
    imageSize: { width: 1380, height: 793 },
  },
  {
    name: 'AMPP ITS SC',
    description:
      'A website for the branding needs of AMPP ITS Student Chapter. This is my first collaborative project using Next.js',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: '/images/projects/ampp.webp',
    imageSize: { width: 1380, height: 793 },
  },
  {
    name: 'Anjemin',
    description:
      'A progressive web app that provides pickup, drop-off, and logistics services for students.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    image: ['/images/projects/anjemin.webp', '/images/projects/anjemin-2.webp'],
    imageSize: { width: 1308, height: 2708 },
  },
];

const tabs = ['Personal', 'Internship', 'College', 'Contributor'] as const;
type ProjectTab = (typeof tabs)[number];

const techLists: Record<ProjectTab, string[][]> = {
  Personal: personalProjects
    .filter(({ category = 'Personal' }) => category === 'Personal')
    .map(({ tech }) => tech),
  Internship: internshipProjects.map(({ tech }) => tech),
  College: personalProjects
    .filter(({ category }) => category === 'College')
    .map(({ tech }) => tech),
  Contributor: projects.map(({ tech }) => tech),
};
const allTechLists = Object.values(techLists).flat();
const techNames = Array.from(new Set(allTechLists.flat()));

function TechBadges({
  tech,
  highlighted,
}: {
  tech: string[];
  highlighted: string[];
}) {
  return (
    <div className='flex flex-wrap gap-2'>
      {tech.map((name) => (
        <Badge
          key={name}
          variant={highlighted.includes(name) ? 'default' : 'secondary'}
        >
          {name}
        </Badge>
      ))}
    </div>
  );
}

export default function Project() {
  const [activeTab, setActiveTab] = React.useState<ProjectTab>('Personal');
  React.useEffect(() => {
    const linkedTab = tabs.find(
      (tab) => window.location.hash === `#${tab.toLowerCase()}`
    );
    if (linkedTab) setActiveTab(linkedTab);
  }, []);

  const [selectedTech, setSelectedTech] = React.useState<string[]>([]);
  const isFiltering = selectedTech.length > 0;
  /** A project must use everything that is selected. */
  const hasSelected = (tech: string[]) =>
    selectedTech.every((name) => tech.includes(name));
  const usesTech = ({ tech }: { tech: string[] }) => hasSelected(tech);
  const matchingLists = allTechLists.filter(hasSelected);
  // Options that would leave no projects are not offered.
  const techOptions = techNames
    .map((name) => ({
      name,
      count: matchingLists.filter((list) => list.includes(name)).length,
    }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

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
        className='text-4xl font-medium mb-8'
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        My Projects
      </motion.h1>
      <div className='mb-8 flex flex-col-reverse items-start gap-4 lg:flex-row lg:items-center lg:justify-between'>
        {isFiltering ? (
          <div className='flex flex-wrap items-center gap-2 text-neutral-400'>
            <p role='status' className='mr-1'>
              <span className='font-medium text-white'>
                {matchingLists.length}
              </span>{' '}
              {matchingLists.length === 1 ? 'project uses' : 'projects use'}{' '}
              <span className='sr-only'>{selectedTech.join(' and ')}</span>
            </p>
            {selectedTech.map((name) => (
              <Button
                key={name}
                variant='outline'
                size='sm'
                aria-label={`Remove ${name}`}
                onClick={() =>
                  setSelectedTech(selectedTech.filter((item) => item !== name))
                }
                className='rounded-full border-highlight/40 bg-highlight/10 text-white hover:bg-highlight/20 hover:text-white'
              >
                {name}
                <X aria-hidden='true' />
              </Button>
            ))}
          </div>
        ) : (
          <div
            role='tablist'
            aria-label='Project categories'
            className='inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-1'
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
        )}
        <TechSearch
          options={techOptions}
          value={selectedTech}
          onChange={setSelectedTech}
        />
      </div>
      <div className={isFiltering ? 'space-y-6' : undefined}>
        {tabs.map((tab) => (
          <div
            key={tab}
            role={isFiltering ? undefined : 'tabpanel'}
            id={`${tabId}-${tab}-panel`}
            aria-labelledby={isFiltering ? undefined : `${tabId}-${tab}-tab`}
            hidden={
              isFiltering
                ? !techLists[tab].some(hasSelected)
                : activeTab !== tab
            }
            tabIndex={isFiltering ? undefined : 0}
          >
            <div className='space-y-6'>
              {tab === 'Internship' &&
                internshipProjects.filter(usesTech).map((project) => (
                  <Card
                    key={project.name}
                    className='grid gap-8 border-neutral-800 bg-background p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
                  >
                    <div className='flex min-w-0 flex-col gap-6'>
                      <div className='space-y-3'>
                        <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                          Internship
                        </Badge>
                        <h2 className='text-lg font-medium md:text-2xl'>
                          {project.name}
                        </h2>
                        <p className='text-sm text-neutral-400'>
                          {project.role} · {project.company}
                        </p>
                        <p className='text-sm text-neutral-500'>
                          {project.timeline}
                        </p>
                      </div>
                      <p className='leading-relaxed text-neutral-300'>
                        {project.description}
                      </p>
                      <TechBadges
                        tech={project.tech}
                        highlighted={selectedTech}
                      />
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
              {tab === 'Contributor' &&
                projects.filter(usesTech).map((project) => (
                  <Card
                    key={project.name}
                    className='grid gap-8 border-neutral-800 bg-background p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
                  >
                    <div className='flex min-w-0 flex-col gap-6'>
                      <div className='space-y-3'>
                        <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                          Contributor
                        </Badge>
                        <h2 className='text-lg font-medium md:text-2xl'>
                          {project.name}
                        </h2>
                      </div>
                      <p className='leading-relaxed text-neutral-300'>
                        {project.description}
                      </p>
                      <TechBadges
                        tech={project.tech}
                        highlighted={selectedTech}
                      />
                    </div>
                    <div className='flex min-w-0 items-center justify-center gap-4'>
                      {Array.isArray(project.image) ? (
                        project.image.map((image, index) => (
                          <div
                            key={image}
                            className='min-w-0 max-w-[170px] flex-1'
                          >
                            <Image
                              src={image}
                              width={project.imageSize.width}
                              height={project.imageSize.height}
                              alt={`${project.name} mobile preview ${
                                index + 1
                              }`}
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
              {personalProjects
                .filter(
                  (project) =>
                    (project.category ?? 'Personal') === tab &&
                    usesTech(project)
                )
                .map((project) => (
                  <Card
                    key={project.name}
                    className='grid gap-8 border-neutral-800 bg-background p-6 text-white sm:p-8 lg:grid-cols-2 lg:items-center'
                  >
                    <div className='flex min-w-0 flex-col gap-6'>
                      <div className='space-y-3'>
                        <Badge className='border-neutral-700 bg-neutral-900 text-neutral-300'>
                          {tab}
                        </Badge>
                        <h2 className='text-lg font-medium md:text-2xl'>
                          {project.name}
                        </h2>
                      </div>
                      <p className='leading-relaxed text-neutral-300'>
                        {project.description}
                      </p>
                      <TechBadges
                        tech={project.tech}
                        highlighted={selectedTech}
                      />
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
                            className='w-fit border-neutral-700 bg-background hover:bg-neutral-900 hover:text-white'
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
                            className='w-fit border-neutral-700 bg-background hover:bg-neutral-900 hover:text-white'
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
      </div>
    </section>
  );
}
