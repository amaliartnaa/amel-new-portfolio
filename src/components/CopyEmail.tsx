'use client';

import { Check, Copy } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { siteConfig } from '@/constant/config';

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
    } catch {
      // The address stays visible, so it can still be copied by hand.
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <div className='mt-5 flex items-center gap-1 text-sm text-neutral-400'>
      <span className='select-all'>{siteConfig.email}</span>
      <button
        type='button'
        onClick={copy}
        aria-label='Copy email address'
        className='rounded-md p-2 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white'
      >
        <Icon aria-hidden='true' className='size-4' />
      </button>
      <span role='status' className='sr-only'>
        {copied ? 'Email address copied' : ''}
      </span>
    </div>
  );
}
