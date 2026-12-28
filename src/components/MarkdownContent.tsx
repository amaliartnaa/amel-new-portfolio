import React from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import CodeSnippet from '@/components/CodeSnippet';
import NoteVideo from '@/components/NoteVideo';

const components: Components = {
  // The page title is the only h1.
  h1: ({ children }) => (
    <h2 className='pt-6 text-3xl font-semibold text-white'>{children}</h2>
  ),
  h2: ({ children }) => (
    <h2 className='pt-6 text-2xl font-semibold text-white'>{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className='pt-3 text-xl font-semibold text-white'>{children}</h3>
  ),
  a: ({ href, children }) => {
    const isExternal = /^https?:\/\//.test(href ?? '');
    return (
      <a
        href={href}
        {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
        className='text-highlight underline decoration-highlight/40 underline-offset-4 hover:decoration-highlight'
      >
        {children}
      </a>
    );
  },
  strong: ({ children }) => (
    <strong className='font-semibold text-white'>{children}</strong>
  ),
  ul: ({ children }) => (
    <ul className='list-disc space-y-2 pl-5'>{children}</ul>
  ),
  ol: ({ children, start }) => (
    <ol start={start} className='list-decimal space-y-2 pl-5'>
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className='space-y-4 border-l-2 border-neutral-600 pl-5 text-neutral-300'>
      {children}
    </blockquote>
  ),
  hr: () => <hr className='border-neutral-800' />,
  img: ({ src, alt }) =>
    src?.endsWith('.mp4') ? (
      <NoteVideo src={src} label={alt ?? ''} />
    ) : (
      // Markdown images have no dimensions, which next/image requires.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt ?? ''}
        loading='lazy'
        className='h-auto max-w-full rounded-2xl border border-neutral-800'
      />
    ),
  table: ({ children }) => (
    <div className='overflow-x-auto'>
      <table className='w-full text-left text-sm'>{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className='border-b border-neutral-700 px-3 py-2 text-white'>
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className='border-b border-neutral-800 px-3 py-2'>{children}</td>
  ),
  code: ({ children }) => (
    <code className='rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[0.9em] text-neutral-200'>
      {children}
    </code>
  ),
  pre: ({ children }) => {
    const block = React.Children.toArray(children)[0];
    if (
      !React.isValidElement<{ className?: string; children?: React.ReactNode }>(
        block
      )
    ) {
      return <pre>{children}</pre>;
    }
    const language = /language-(\S+)/.exec(block.props.className ?? '')?.[1];
    return (
      <CodeSnippet
        language={language ?? 'text'}
        code={String(block.props.children ?? '').trimEnd()}
      />
    );
  },
};

export default function MarkdownContent({ content }: { content: string }) {
  return (
    <div className='space-y-5 break-words leading-8 text-neutral-400'>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
