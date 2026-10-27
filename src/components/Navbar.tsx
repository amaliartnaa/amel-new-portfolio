'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { AiOutlineFolderOpen, AiOutlineHome } from 'react-icons/ai';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { FaRegCircleUser } from 'react-icons/fa6';
import { LuPenTool } from 'react-icons/lu';

import { Button } from '@/components/ui/button';
import { DropdownMenuContent } from '@/components/ui/dropdown-menu';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      name: 'Home',
      icon: <AiOutlineHome />,
      link: '/',
      description: 'Main page of my website',
    },
    {
      name: 'About',
      icon: <FaRegCircleUser />,
      link: '/about',
      description: 'Information about me and my experiences',
    },
    {
      name: 'Projects',
      icon: <AiOutlineFolderOpen />,
      link: '/projects',
      description: 'A list of projects I have worked on',
    },
    {
      name: 'Blog',
      icon: <LuPenTool />,
      link: '/blog',
      description: 'Notes on books, everyday life, and passing thoughts',
    },
  ];

  return (
    <nav className='fixed top-4 right-4 w-auto lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:bg-neutral-900 lg:backdrop-blur-md lg:shadow-lg rounded-lg lg:rounded-2xl lg:p-3 flex justify-center items-end md:items-center z-50'>
      <div className='hidden lg:flex gap-10 px-4'>
        {menuItems.map((item, index) => (
          <Link
            key={index}
            href={item.link}
            className='text-white hover:text-neutral-300 transition'
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className='lg:hidden'>
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button className='flex items-center space-x-2 focus:ring-0 focus:outline-none min-w-[fit-content]'>
              <p>Menu</p>
              <div className='flex items-center justify-center'>
                {open ? <FaChevronUp size={20} /> : <FaChevronDown />}
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align='end'
            className='w-80 max-w-[calc(100vw-2rem)] bg-neutral-900/95 text-white mt-6 p-3 rounded-lg border border-neutral-700 mr-2 backdrop-blur-md space-y-2'
          >
            {menuItems.map((item, index) => (
              <DropdownMenuItem
                key={index}
                asChild
                className='items-start data-[highlighted]:bg-black'
              >
                <Link
                  href={item.link}
                  className='flex flex-row bg-black hover:rounded-lg items-center'
                >
                  <div className='w-14 h-12 shrink-0 bg-neutral-900 text-white flex items-center justify-center rounded-lg'>
                    {React.cloneElement(item.icon, { size: 20 })}
                  </div>
                  <div className='flex min-w-0 flex-col p-2 rounded-lg w-full gap-2'>
                    <p className='font-medium text-white'>{item.name}</p>
                    <p className='text-xs text-neutral-400'>
                      {item.description}
                    </p>
                  </div>
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
