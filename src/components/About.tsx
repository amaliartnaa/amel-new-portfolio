'use client';

import { motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { BiLogoTypescript } from 'react-icons/bi';
import { FaRegHandPointDown } from 'react-icons/fa';
import { RiReactjsFill } from 'react-icons/ri';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';
import { SiExpress } from 'react-icons/si';
import { TbBrandPrisma } from 'react-icons/tb';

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
      <section className='w-full min-h-screen bg-black text-white flex flex-col justify-center items-start gap-8 mt-10'>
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
            <span className='font-bold text-white'>Amel</span>. I'm currently
            studying Information Systems at the Institut Teknologi Sepuluh
            Nopember (ITS) in Surabaya, Indonesia.
          </p>
          <p>
            At first, I wasn’t sure which area of technology I wanted to focus
            on. But in 2023, I discovered my passion for web development,
            particularly frontend development. While pursuing my degree and
            sharpening my software development skills, I’ve also been actively
            involved in extracurricular activities, including student
            organizations and event committees. Through these experiences, I’ve
            had the opportunity to contribute by building websites needed for
            the committees I was part of.
          </p>
          <p>
            Over time, I’ve developed a strong preference for certain tech
            stacks, which have become my go-to tools:
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.2 }}
          className='flex flex-wrap gap-6'
        >
          {[
            { Icon: SiNextdotjs, color: 'gray-500' },
            { Icon: BiLogoTypescript, color: 'blue-500' },
            { Icon: RiReactjsFill, color: 'cyan-500' },
            { Icon: SiTailwindcss, color: 'cyan-300' },
            { Icon: SiExpress, color: 'gray-500' },
            { Icon: TbBrandPrisma, color: 'teal-500' },
          ].map(({ Icon, color }, index) => (
            <motion.div
              key={index}
              initial={{ y: -100, rotate: -20, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 10,
                delay: index * 0.1,
              }}
            >
              <Icon
                size={35}
                className={`text-white hover:scale-110 transition-all duration-200 ${
                  color === 'gray-500'
                    ? 'hover:text-gray-500'
                    : color === 'blue-500'
                    ? 'hover:text-blue-500'
                    : color === 'cyan-500'
                    ? 'hover:text-cyan-500'
                    : color === 'cyan-300'
                    ? 'hover:text-cyan-300'
                    : color === 'teal-500'
                    ? 'hover:text-teal-500'
                    : 'hover:text-gray-500'
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          className={`flex items-center gap-2 md:mt-10 transition-opacity duration-300 ${
            isExperienceVisible ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <p className='text-neutral-500 text-md'>
            Scroll down for look my experiences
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
