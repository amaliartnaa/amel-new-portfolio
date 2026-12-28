import React from 'react';

import { MountainHorizon } from '@/components/NightSky';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  return (
    <footer className='bg-background text-white'>
      <MountainHorizon />
      <div className='px-6 py-8 md:px-16'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='text-center md:text-left'>
            <p className='text-sm text-gray-400'>
              © {new Date().getFullYear()} Ratna Amalia Azzahra. All rights
              reserved.
            </p>
          </div>

          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
