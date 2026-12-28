'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';

import { Mountains } from '@/components/NightSky';
import SocialLinks from '@/components/SocialLinks';
import StarField from '@/components/StarField';

const pages = [
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
];

const focusRing =
  'rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href);

/** Marks the current page. It slides to the next page name after a click. */
function ActiveStar() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      layoutId='active-star'
      aria-hidden='true'
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 260, damping: 26 }
      }
      className='absolute -bottom-1.5 left-1/2 -ml-0.5 h-1 w-1 rounded-full bg-highlight shadow-[0_0_10px_3px_hsl(var(--highlight)/0.6)]'
    />
  );
}

const logoStars = [
  [3, 21],
  [12, 9],
  [18, 15],
  [25, 4],
  [35, 21],
];

/** Mountains drawn as a constellation. It links to the home page. */
function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href='/'
      aria-label='Home'
      onClick={onClick}
      className={`group flex h-9 items-center ${focusRing}`}
    >
      <svg viewBox='0 0 38 24' aria-hidden='true' className='h-6 w-auto'>
        <polyline
          points={logoStars.join(' ')}
          fill='none'
          stroke='white'
          strokeOpacity='0.55'
          strokeWidth='1.2'
          className='transition-opacity group-hover:opacity-60'
        />
        {logoStars.map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={y === 4 ? 2.8 : 2}
            className={y === 4 ? 'fill-highlight' : 'fill-white'}
          />
        ))}
      </svg>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const { scrollY } = useScroll();

  // On phones the bar leaves while reading and returns on the way up.
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsAtTop(current < 24);
    if (current < 80) setIsHidden(false);
    else if (Math.abs(current - previous) > 4) setIsHidden(current > previous);
  });

  useEffect(() => {
    const menu = menuRef.current;
    if (!isOpen || !menu) return;
    menu.showModal();
    document.documentElement.style.overflow = 'hidden';
    // The menu button does not exist on wider screens.
    const wideScreen = window.matchMedia('(min-width: 768px)');
    const close = () => setIsOpen(false);
    wideScreen.addEventListener('change', close);
    return () => {
      menu.close();
      document.documentElement.style.overflow = '';
      wideScreen.removeEventListener('change', close);
    };
  }, [isOpen]);

  const handleContactClick = (event: React.MouseEvent) => {
    setIsOpen(false);
    if (pathname !== '/') return;
    event.preventDefault();
    // Wait until the closed menu lets the page scroll again.
    requestAnimationFrame(() =>
      document.getElementById('contact')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'center',
      })
    );
  };

  return (
    <header>
      <nav
        aria-label='Main'
        className='fixed left-1/2 top-4 z-50 hidden -translate-x-1/2 items-center gap-8 rounded-full border border-white/10 bg-background/50 py-2 pl-5 pr-2 text-white shadow-lg backdrop-blur-xl md:flex'
      >
        <span className='relative flex'>
          <Logo />
          {isActive(pathname, '/') && <ActiveStar />}
        </span>
        {pages.map(({ name, href }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`relative transition-colors hover:text-white ${focusRing} ${
                active ? 'text-white' : 'text-neutral-300'
              }`}
            >
              {name}
              {active && <ActiveStar />}
            </Link>
          );
        })}
        <Link
          href='/#contact'
          onClick={handleContactClick}
          className='rounded-full bg-white/10 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
        >
          Say hello
        </Link>
      </nav>

      <div
        className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b px-5 text-white transition duration-300 has-[:focus-visible]:translate-y-0 motion-reduce:transition-none md:hidden ${
          isHidden ? '-translate-y-full' : ''
        } ${
          isAtTop
            ? 'border-transparent'
            : 'border-white/10 bg-background/60 backdrop-blur-xl'
        }`}
      >
        <Logo />
        <button
          type='button'
          aria-label='Open menu'
          aria-haspopup='dialog'
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className={`-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-2 ${focusRing}`}
        >
          <span className='h-0.5 w-6 rounded-full bg-white' />
          <span className='h-0.5 w-6 rounded-full bg-white' />
        </button>
      </div>

      <dialog
        ref={menuRef}
        aria-label='Menu'
        onClose={() => setIsOpen(false)}
        className='m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-white'
      >
        {isOpen && (
          <div className='relative isolate flex h-full flex-col overflow-y-auto bg-gradient-to-b from-[#0b0d1a] via-[#1a1f3d] to-[#4a4f86] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300'>
            <StarField />
            <div className='absolute inset-0 -z-10 overflow-hidden'>
              <Mountains id='menu' className='h-2/5' />
            </div>
            <div className='flex h-16 shrink-0 items-center justify-between px-5'>
              <Logo onClick={() => setIsOpen(false)} />
              <button
                type='button'
                aria-label='Close menu'
                onClick={() => setIsOpen(false)}
                className={`-mr-2 flex h-11 w-11 items-center justify-center ${focusRing}`}
              >
                <X size={28} aria-hidden='true' />
              </button>
            </div>
            <nav aria-label='Main' className='my-auto px-8 py-6'>
              <ul className='space-y-5'>
                {[{ name: 'Home', href: '/' }, ...pages].map(
                  ({ name, href }, index) => {
                    const active = isActive(pathname, href);
                    return (
                      <motion.li
                        key={href}
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                      >
                        <Link
                          href={href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setIsOpen(false)}
                          className={`inline-flex items-center gap-4 text-5xl font-medium ${focusRing} ${
                            active ? 'text-white' : 'text-neutral-300'
                          }`}
                        >
                          {name}
                          {active && (
                            <span
                              aria-hidden='true'
                              className='h-2 w-2 rounded-full bg-highlight shadow-[0_0_14px_4px_hsl(var(--highlight)/0.6)]'
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  }
                )}
              </ul>
            </nav>
            <div className='flex shrink-0 items-center justify-between px-8 pb-10'>
              <SocialLinks size={24} className='gap-6' />
              <Link
                href='/#contact'
                onClick={handleContactClick}
                className='rounded-full border border-white/20 bg-white/10 px-5 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
              >
                Say hello
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </header>
  );
}
