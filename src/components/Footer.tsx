import React from 'react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className='bg-black text-white py-8 px-6 md:px-16'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
        <div className='text-center md:text-left'>
          <p className='text-sm text-gray-400'>
            © {new Date().getFullYear()} Ratna Amalia Azzahra. All rights
            reserved.
          </p>
        </div>

        <div className='flex space-x-4'>
          <a
            aria-label='GitHub'
            href='https://github.com/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaGithub
              size={20}
              className='hover:text-gray-400 transition-colors'
            />
          </a>
          <a
            aria-label='LinkedIn'
            href='https://linkedin.com/in/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaLinkedin
              size={20}
              className='hover:text-gray-400 transition-colors'
            />
          </a>
          <a
            aria-label='Instagram'
            href='https://instagram.com/amaliartnaa'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaInstagram
              size={20}
              className='hover:text-gray-400 transition-colors'
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
