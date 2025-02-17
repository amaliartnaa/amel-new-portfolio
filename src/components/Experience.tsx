'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import React from 'react';
import { FaGlobe, FaInstagram } from 'react-icons/fa';

import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Avalon AI',
    timeline: 'Nov 2024 - Present',
    location: 'Surabaya, Indonesia',
    logo: '/images/experiences/avalon.jpg',
    linkedin: 'https://www.linkedin.com/company/avalon-ai/',
    instagram: 'https://www.instagram.com/avalonai.org_/',
    website: 'https://avalon-ai.org/',
    tech: [
      'Android Studio',
      'Kotlin',
      'Firebase',
      'Next.js',
      'Tailwind CSS',
      'Typescript',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'BetaU',
    timeline: 'Jun 2024 - Present',
    location: 'Surabaya, Indonesia',
    logo: '/images/experiences/betau.jpg',
    linkedin: 'https://www.linkedin.com/company/beta-u/',
    instagram: 'https://www.instagram.com/betafor.u/',
    website: '',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
];

export default function Experience() {
  return (
    <motion.section
      className='w-full mt-16'
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <h2 className='text-4xl font-bold mb-8'>Experiences</h2>
      <div className='flex flex-col gap-6'>
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Card
              key={index}
              className='bg-neutral-900 text-white border border-neutral-800 p-5 flex flex-col lg:flex-row justify-between lg:items-center gap-6'
            >
              <div className='flex flex-row gap-6'>
                <Avatar className='h-12 w-12 lg:w-16 lg:h-16'>
                  <AvatarImage src={exp.logo} />
                </Avatar>
                <div className='flex flex-col lg:gap-0 gap-2 '>
                  <h3 className='text-xl font-semibold'>
                    {exp.role} @{' '}
                    <Link
                      href={exp.linkedin}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='underline'
                      style={{ cursor: "url('/images/new-tab.png'), pointer" }}
                    >
                      {exp.company}
                    </Link>
                  </h3>
                  <p className='text-neutral-400'>{exp.location}</p>
                  <p className='text-neutral-500 text-sm mt-1'>
                    {exp.timeline}
                  </p>
                </div>
              </div>
              <div className='flex flex-col lg:items-end gap-3'>
                <div className='flex flex-wrap gap-2'>
                  {exp.tech.map((item, i) => (
                    <Badge
                      key={i}
                      className='bg-neutral-800 text-neutral-300 text-xs px-2 py-1 rounded-lg'
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
                <div className='flex gap-4'>
                  <Link
                    href={exp.website}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaGlobe size={20} className='text-white cursor-pointer' />
                  </Link>
                  <Link
                    href={exp.instagram}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaInstagram
                      size={20}
                      className='text-white cursor-pointer'
                    />
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
