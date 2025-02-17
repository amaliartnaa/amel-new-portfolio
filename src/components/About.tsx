'use client';

import { motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import { BiLogoTypescript } from 'react-icons/bi';
import { FaRegHandPointDown } from 'react-icons/fa';
import { RiNextjsFill, RiReactjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { SiExpress } from 'react-icons/si';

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
        <div className='max-w-3xl space-y-4'>
          <h1 className='text-5xl font-bold'>Ratna Amalia Azzahra</h1>
        </div>
        <div className='max-w-3xl space-y-4 text-neutral-400'>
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
        </div>
        <div className='flex flex-row gap-6'>
          <RiNextjsFill
            size={35}
            className='text-white hover:text-gray-500 hover:scale-110 transition-all duration-200'
          />
          <BiLogoTypescript
            size={35}
            className='text-white hover:text-blue-500 hover:scale-110 transition-all duration-200'
          />
          <RiReactjsFill
            size={35}
            className='text-white hover:text-cyan-500 hover:scale-110 transition-all duration-200'
          />
          <RiTailwindCssFill
            size={35}
            className='text-white hover:text-cyan-300  hover:scale-110 transition-all duration-200'
          />
          <SiExpress
            size={35}
            className='text-white hover:text-gray-500  hover:scale-110 transition-all duration-200'
          />
        </div>
        <div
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
        </div>
      </section>

      <div ref={experienceRef} className='h-[1vh] w-full bg-transparent'></div>
    </>
  );
}
