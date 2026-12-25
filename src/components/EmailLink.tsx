'use client';

import React from 'react';

import { siteConfig } from '@/constant/config';

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  siteConfig.email
)}`;

/**
 * Opens Gmail in a new tab, because a mailto link does nothing on a computer
 * without a mail app. Phones have one, so they keep the mailto link.
 */
const EmailLink = React.forwardRef<
  HTMLAnchorElement,
  Omit<React.ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'>
>((props, ref) => (
  <a
    {...props}
    ref={ref}
    href={gmailUrl}
    target='_blank'
    rel='noopener noreferrer'
    onClick={(event) => {
      if (!window.matchMedia('(pointer: coarse)').matches) return;
      event.preventDefault();
      window.location.href = `mailto:${siteConfig.email}`;
    }}
  />
));
EmailLink.displayName = 'EmailLink';

export default EmailLink;
