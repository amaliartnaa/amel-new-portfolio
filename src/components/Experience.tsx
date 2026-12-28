'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGlobe, FaInstagram } from 'react-icons/fa';

import { experiences } from '@/data/experiences';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

/** Shows the words between ** and ** in the highlight color. */
function Highlighted({ text }: { text: string }) {
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className='font-medium text-highlight'>
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function Experience() {
  return (
    <section
      id='experiences'
      aria-labelledby='experiences-heading'
      className='mt-16 w-full'
    >
      <h2 id='experiences-heading' className='mb-8 text-4xl font-medium'>
        Experiences
      </h2>
      <div className='flex flex-col gap-6'>
        {experiences.map((exp) => (
          <motion.article
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className='flex flex-col gap-6 border-neutral-800 bg-neutral-900 p-5 text-white sm:p-8'>
              <div className='flex flex-col gap-4 sm:flex-row sm:gap-6'>
                <Avatar className='h-14 w-14 sm:h-16 sm:w-16'>
                  {exp.logo && (
                    <AvatarImage src={exp.logo} alt={`${exp.company} logo`} />
                  )}
                  <AvatarFallback className='bg-neutral-800 font-semibold text-neutral-200'>
                    {exp.initials}
                  </AvatarFallback>
                </Avatar>
                <div className='min-w-0 space-y-2'>
                  <h3 className='text-xl font-semibold leading-snug'>
                    {exp.role}
                  </h3>
                  <p className='text-neutral-300'>
                    {exp.linkedin ? (
                      <Link
                        href={exp.linkedin}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='underline underline-offset-4 hover:text-white'
                      >
                        {exp.company}
                      </Link>
                    ) : (
                      exp.company
                    )}
                    {' · '}
                    {exp.employmentType}
                  </p>
                  <p className='text-sm text-neutral-400'>{exp.timeline}</p>
                  <p className='text-sm text-neutral-400'>
                    {exp.location} · {exp.workArrangement}
                  </p>
                </div>
              </div>
              {exp.descriptions.length > 0 && (
                <ul className='list-disc space-y-3 pl-5 text-sm leading-relaxed text-neutral-300 md:text-base'>
                  {exp.descriptions.map((description) => (
                    <li key={description} className='pl-1'>
                      <Highlighted text={description} />
                    </li>
                  ))}
                </ul>
              )}
              <div className='flex flex-wrap items-center justify-between gap-4'>
                <div className='flex flex-wrap gap-2'>
                  {exp.tech.map((item) => (
                    <Badge
                      key={item}
                      className='rounded-lg bg-neutral-800 px-2 py-1 text-xs text-neutral-300'
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
                {(exp.website || exp.instagram) && (
                  <div className='flex gap-4'>
                    {exp.website && (
                      <Link
                        href={exp.website}
                        aria-label={`${exp.company} website`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-neutral-300 hover:text-white'
                      >
                        <FaGlobe size={20} />
                      </Link>
                    )}
                    {exp.instagram && (
                      <Link
                        href={exp.instagram}
                        aria-label={`${exp.company} Instagram`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-neutral-300 hover:text-white'
                      >
                        <FaInstagram size={20} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </Card>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
