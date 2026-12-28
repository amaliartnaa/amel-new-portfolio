import React from 'react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const links = [
  { name: 'GitHub', href: 'https://github.com/amaliartnaa', Icon: FaGithub },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/amaliartnaa',
    Icon: FaLinkedin,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/amaliartnaa',
    Icon: FaInstagram,
  },
];

export default function SocialLinks({
  size = 20,
  className = 'gap-4',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          aria-label={name}
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          className='rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
        >
          <Icon size={size} className='transition-colors hover:text-gray-400' />
        </a>
      ))}
    </div>
  );
}
