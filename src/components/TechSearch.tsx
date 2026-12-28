'use client';

import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

type TechSearchProps = {
  /** The count is the number of projects left after adding that option. */
  options: { name: string; count: number }[];
  value: string[];
  onChange: (tech: string[]) => void;
};

// "nextjs", "next js", and "Next.js" should all find the same option.
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Ranks exact names first, then names that start with the typed text. */
function rankOption(option: string, search: string) {
  const name = simplify(option);
  const query = simplify(search);

  if (name === query) return 1;
  if (name.startsWith(query)) return 0.8;
  return name.includes(query) ? 0.5 : 0;
}

export default function TechSearch({
  options,
  value,
  onChange,
}: TechSearchProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const matches = options
    .map((option) => ({ ...option, rank: rankOption(option.name, search) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) return;

    setSearch('');
    // On phones, make room for the list above the on-screen keyboard.
    if (window.matchMedia('(max-width: 639px)').matches) {
      triggerRef.current?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      });
    }
  };

  return (
    <div className='flex w-full items-center gap-2 sm:w-auto'>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            ref={triggerRef}
            variant='outline'
            role='combobox'
            aria-expanded={open}
            aria-label={
              value.length > 0
                ? `Tools or skills: ${value.join(', ')}. Change them`
                : 'Search projects by tool or skill'
            }
            className='h-11 scroll-mt-20 min-w-0 flex-1 justify-start rounded-xl border-neutral-800 bg-neutral-900 font-normal sm:w-72 sm:flex-none'
          >
            <Search className='opacity-50' aria-hidden='true' />
            <span
              className={cn(
                'truncate',
                value.length === 0 && 'text-muted-foreground'
              )}
            >
              {value.join(', ') || 'Search by tool or skill'}
            </span>
            <ChevronsUpDown className='ml-auto opacity-50' aria-hidden='true' />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align='start'
          side='bottom'
          // The keyboard would otherwise push the list above the button.
          avoidCollisions={false}
          className='w-[var(--radix-popover-trigger-width)] p-0'
        >
          <Command shouldFilter={false}>
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder='Try Power BI or Next.js'
            />
            <CommandList className='max-h-48 sm:max-h-72'>
              <CommandEmpty>
                {value.length > 0
                  ? 'No project combines these yet.'
                  : 'No project uses that yet.'}
              </CommandEmpty>
              <CommandGroup>
                {matches.map(({ name, count }) => (
                  <CommandItem
                    key={name}
                    value={name}
                    onSelect={() => {
                      // The list stays open, so more can be added.
                      onChange(
                        value.includes(name)
                          ? value.filter((item) => item !== name)
                          : [...value, name]
                      );
                      setSearch('');
                    }}
                  >
                    <Check
                      aria-hidden='true'
                      className={
                        value.includes(name) ? 'opacity-100' : 'opacity-0'
                      }
                    />
                    {name}
                    {value.includes(name) && (
                      <span className='sr-only'>, selected</span>
                    )}
                    <span className='ml-auto text-xs text-muted-foreground'>
                      {count} {count === 1 ? 'project' : 'projects'}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {value.length > 0 && (
        <Button
          variant='ghost'
          size='icon'
          aria-label='Clear the search'
          onClick={() => onChange([])}
          className='h-11 w-11 shrink-0 rounded-xl'
        >
          <X aria-hidden='true' />
        </Button>
      )}
    </div>
  );
}
