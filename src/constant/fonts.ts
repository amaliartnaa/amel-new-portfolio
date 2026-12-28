import { Mrs_Saint_Delafield, Outfit } from 'next/font/google';

/** The main font of the website, used through the font-sans class. */
export const mainFont = Outfit({
  subsets: ['latin'],
  variable: '--font-main',
});

export const signatureFont = Mrs_Saint_Delafield({
  subsets: ['latin'],
  weight: '400',
});
