import React from 'react';

import CopyEmail from '@/components/CopyEmail';
import EmailLink from '@/components/EmailLink';
import { Button } from '@/components/ui/button';

import { signatureFont } from '@/constant/fonts';

export default function Contact() {
  return (
    <section
      aria-labelledby='contact'
      className='relative flex flex-col items-center px-6 pb-32 pt-8 text-center text-white md:pb-40'
    >
      <h2
        id='contact'
        className={`${signatureFont.className} text-7xl font-normal md:text-8xl`}
      >
        Say hello
      </h2>
      <p className='mt-4 max-w-md leading-7 text-neutral-400'>
        Have a question, an idea, or just want to chat? I'd be happy to hear
        from you.
      </p>
      <Button asChild size='lg' className='mt-8'>
        <EmailLink>Send me an email</EmailLink>
      </Button>
      <CopyEmail />
    </section>
  );
}
