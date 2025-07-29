'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';
import { MdOutlineNavigateNext } from 'react-icons/md';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const projects = [
  {
    name: 'ISE! 2024',
    description:
      'A website for Information System Expo 2024, an annual event organized by the Information Systems Department of Institut Teknologi Sepuluh Nopember.',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    link: '',
    image: '/images/projects/ise.png',
    imageSize: { width: 400, height: 300 },
  },
  {
    name: 'AMPP ITS SC',
    description:
      'A website for the branding needs of AMPP ITS Student Chapter. This is my first collaborative project using Next.js',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    link: '',
    image: '/images/projects/ampp.png',
    imageSize: { width: 400, height: 300 },
  },
  {
    name: 'Anjemin',
    description:
      'A progressive web app that provides pickup, drop-off, and logistics services for students.',
    tech: ['Next.js', 'Tailwind CSS', 'Typescript'],
    link: '',
    image: ['/images/projects/anjemin.png', '/images/projects/anjemin-2.png'],
    imageSize: { width: 170, height: 100 },
  },
];

export default function Project() {
  return (
    <section className='w-full mt-40'>
      <motion.h2
        className='text-4xl font-bold mb-8'
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        My Projects
      </motion.h2>
      <div className='flex flex-col gap-6'>
        {projects.map((project, index) => (
          <div key={index} className='flex flex-row lg:gap-10 items-center'>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className='flex w-full'
            >
              <Card
                key={index}
                className='bg-black text-white border border-neutral-800 p-4 flex w-full'
              >
                <div className='flex flex-col gap-8 p-4 flex-1'>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className='flex flex-row justify-center items-center gap-4'>
                    {Array.isArray(project.image) ? (
                      project.image.map((image, index) => (
                        <motion.div
                          key={index}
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
                            className='flex lg:hidden'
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
                          className='flex lg:hidden'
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
                  <Button
                    variant='outline'
                    className='bg-black hover:bg-neutral-950 hover:text-white border-neutral-700 w-36 h-12 rounded-xl'
                  >
                    View Project <MdOutlineNavigateNext size={22} />
                  </Button>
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
    </section>
  );
}
