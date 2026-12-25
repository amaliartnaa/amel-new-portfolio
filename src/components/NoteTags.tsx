import React from 'react';

import { Badge } from '@/components/ui/badge';

export default function NoteTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;

  return (
    <ul aria-label='Tags' className='mt-5 flex flex-wrap gap-2'>
      {tags.map((tag) => (
        <li key={tag} className='flex'>
          <Badge variant='outline' className='font-medium text-neutral-400'>
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
