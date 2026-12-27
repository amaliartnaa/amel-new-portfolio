'use client';

import { motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { BiLogoTypescript } from 'react-icons/bi';
import { FaDatabase, FaRegHandPointDown } from 'react-icons/fa';
import { RiReactjsFill } from 'react-icons/ri';
import { SiExpress, SiGo, SiNextdotjs, SiTailwindcss } from 'react-icons/si';
import { TbBrandPrisma } from 'react-icons/tb';

import { aboutPhotos } from '@/data/about-photos';

import AboutAvatar from '@/components/AboutAvatar';
import {
  PowerAppsIcon,
  PowerAutomateIcon,
  PowerBiIcon,
  SharePointIcon,
} from '@/components/MicrosoftIcons';
import PhotoStack from '@/components/PhotoStack';
import PythonIcon from '@/components/PythonIcon';

// The pixel character is hidden for now. Set this to true to show it again.
const showPixelAvatar = false;

const skillGroups = [
  {
    category: 'Software Engineering',
    skills: [
      { name: 'Next.js', Icon: SiNextdotjs, color: 'text-neutral-200' },
      { name: 'TypeScript', Icon: BiLogoTypescript, color: 'text-blue-400' },
      { name: 'React', Icon: RiReactjsFill, color: 'text-sky-300' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: 'text-cyan-300' },
      { name: 'Express', Icon: SiExpress, color: 'text-neutral-300' },
      { name: 'Prisma', Icon: TbBrandPrisma, color: 'text-teal-300' },
      { name: 'Go', Icon: SiGo, color: 'text-cyan-400' },
    ],
  },
  {
    category: 'Data Science & Analytics',
    skills: [
      { name: 'Python', Icon: PythonIcon, color: 'text-blue-400' },
      { name: 'SQL', Icon: FaDatabase, color: 'text-sky-400' },
      { name: 'Power BI', Icon: PowerBiIcon, color: '' },
    ],
  },
  {
    category: 'Business Apps & Automation',
    skills: [
      { name: 'Power Apps', Icon: PowerAppsIcon, color: '' },
      {
        name: 'Power Automate',
        Icon: PowerAutomateIcon,
        color: '',
      },
      { name: 'SharePoint', Icon: SharePointIcon, color: '' },
    ],
  },
];

export default function About() {
  const [isExperienceVisible, setIsExperienceVisible] = useState(false);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setIsExperienceVisible(entries[0].isIntersecting);
      },
      { threshold: 0.5 }
    );

    const experienceElement = experienceRef.current;

    if (experienceElement) {
      observer.observe(experienceElement);
    }

    return () => {
      if (experienceElement) {
        observer.unobserve(experienceElement);
      }
    };
  }, []);

  return (
    <>
      <section className='relative w-full min-h-screen text-white flex flex-col justify-center items-start gap-8 py-16 lg:py-24'>
        <div className='grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_360px]'>
          <div className='space-y-8'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className='max-w-3xl space-y-4'
            >
              <h1 className='text-4xl sm:text-5xl font-bold'>
                Ratna Amalia Azzahra
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
              className='max-w-3xl space-y-4 text-neutral-400'
            >
              <p>
                Hello! You can call me{' '}
                <span className='font-bold text-white'>Amel</span>. I graduated
                in 2026 with a degree in Information Systems from Institut
                Teknologi Sepuluh Nopember (ITS) in Surabaya, Indonesia.
              </p>
              <p>
                At first, I wasn’t sure which area of technology I wanted to
                focus on. But in 2023, I discovered my passion for web
                development, particularly frontend development. During my
                studies, I sharpened my software development skills while
                actively participating in student organizations and event
                committees. These experiences gave me the opportunity to build
                websites for the committees I was part of.
              </p>
              <p>
                I’m interested in natural language processing, context-aware
                recommendations, and predictive modeling for practical
                decision-making. I’m particularly curious about how these
                systems uncover meaningful patterns, understand context, and
                support informed decisions. I also want to explore how to
                evaluate these systems and integrate their outputs into
                applications that people can use.
              </p>
              <p>
                Over time, I’ve developed a strong preference for certain tech
                stacks, which have become my go-to tools:
              </p>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='w-full max-w-3xl space-y-8 lg:col-span-2 lg:row-start-2'
          >
            {skillGroups.map(({ category, skills }) => (
              <div key={category} className='space-y-3'>
                <h2 className='text-sm font-semibold text-neutral-200'>
                  {category}
                </h2>
                <ul
                  aria-label={category}
                  className='grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-4'
                >
                  {skills.map(({ name, Icon, color }) => (
                    <li
                      key={name}
                      className='group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/40 px-1 py-3 text-center transition-colors duration-200 hover:border-neutral-600 hover:bg-neutral-900/80 sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:py-4 sm:text-left'
                    >
                      <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-black/40'>
                        <Icon
                          size={28}
                          aria-hidden='true'
                          className={`h-7 w-7 ${color}`}
                        />
                      </span>
                      <span className='min-w-0 text-xs font-medium leading-snug text-neutral-300 transition-colors group-hover:text-white sm:text-sm'>
                        {name === 'TypeScript' ? (
                          <>
                            Type
                            <wbr />
                            Script
                          </>
                        ) : (
                          name
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
          <div className='lg:col-start-2 lg:row-start-1'>
            {showPixelAvatar ? (
              <AboutAvatar />
            ) : (
              <PhotoStack images={aboutPhotos} compact />
            )}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          className={`flex items-center gap-2 md:mt-10 transition-opacity duration-300 ${
            isExperienceVisible ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <p className='text-neutral-500 text-md'>
            Scroll down to explore my experience
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <FaRegHandPointDown size={20} className='text-white' />
          </motion.div>
        </motion.div>
      </section>
      <div ref={experienceRef} className='h-[1vh] w-full bg-transparent'></div>
    </>
  );
}
