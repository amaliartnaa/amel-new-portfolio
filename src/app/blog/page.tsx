import type { Metadata } from 'next';
import React from 'react';

import Navbar from '@/components/Navbar';

import ComingSoon from '@/app/coming-soon';

export const metadata: Metadata = {
  title: 'Blog',
  robots: { index: false, follow: true },
};

export default function page() {
  return (
    <>
      <Navbar />
      <ComingSoon />
    </>
  );
}
