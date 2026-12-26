import React from 'react';

const languageLabels: Record<string, string> = {
  sql: 'T-SQL',
  dax: 'DAX',
  m: 'Power Query M',
  bash: 'Terminal',
  python: 'Python',
  ts: 'TypeScript',
  yaml: 'YAML',
  dockerfile: 'Dockerfile',
  dart: 'Dart',
  java: 'Java',
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
};

const keywords = {
  sql: 'ALL AND APPLY AS BY CASE CREATE CROSS DATABASE DISK DISTINCT ELSE END EXEC FROM GROUP IN IS MOVE NOT NULL OR ORDER OVER RECOVERY RESTORE SELECT THEN TO VALUES VIEW WHEN WHERE WITH WITHIN',
  dax: 'IN NOT RETURN VAR',
  ts: 'await catch const else if let return try',
  python: 'False None True and as def for from if import in not return',
  yaml: 'env id if jobs name needs run steps',
  dart: 'async await bool catch class const else final get if null on return try',
  java: 'boolean break case class default double else false for if int new null private public return static switch true void while',
  html: 'a button div form h6 img input label li nav p span strong ul',
  css: 'media',
  js: 'else function if return var',
  dockerfile: 'AS CMD COPY EXPOSE FROM RUN WORKDIR',
  m: 'and each else if in let null or then type',
};

const keywordSets: Record<string, Set<string> | undefined> = {
  sql: new Set(keywords.sql.split(' ')),
  dax: new Set(keywords.dax.split(' ')),
  ts: new Set(keywords.ts.split(' ')),
  python: new Set(keywords.python.split(' ')),
  yaml: new Set(keywords.yaml.split(' ')),
  dart: new Set(keywords.dart.split(' ')),
  java: new Set(keywords.java.split(' ')),
  html: new Set(keywords.html.split(' ')),
  css: new Set(keywords.css.split(' ')),
  js: new Set(keywords.js.split(' ')),
  dockerfile: new Set(keywords.dockerfile.split(' ')),
  m: new Set(keywords.m.split(' ')),
};

// Groups: comment, string, number, function name, word.
const tokenPattern =
  /(--[^\n]*|\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*")|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][\w.]*(?=\())|(\b[A-Za-z_]\w*\b)/g;

// These comments start with #, which means something else in SQL and M.
const hashCommentLanguages = ['python', 'yaml', 'dockerfile'];
const hashTokenPattern = new RegExp(
  tokenPattern.source.replace('--[^\\n]*', '#[^\\n]*'),
  'g'
);

function highlight(code: string, language: string) {
  const keywordSet = keywordSets[language];
  if (!keywordSet) return code;

  const pattern = hashCommentLanguages.includes(language)
    ? hashTokenPattern
    : tokenPattern;
  const nodes: React.ReactNode[] = [];
  let position = 0;

  for (const match of Array.from(code.matchAll(pattern))) {
    const [text, comment, string, number, functionName] = match;
    const index = match.index ?? 0;
    let color = '';

    if (comment) color = 'text-neutral-500';
    else if (string) color = 'text-emerald-300';
    else if (number) color = 'text-rose-300';
    else if (keywordSet.has(text)) color = 'text-sky-300';
    else if (functionName) color = 'text-violet-300';

    if (!color) continue;
    nodes.push(code.slice(position, index));
    nodes.push(
      <span key={index} className={color}>
        {text}
      </span>
    );
    position = index + text.length;
  }

  nodes.push(code.slice(position));
  return nodes;
}

export default function CodeSnippet({
  title,
  language,
  code,
}: {
  title?: string;
  /** Languages in `keywords` are highlighted. Others show as plain text. */
  language: string;
  code: string;
}) {
  const label = languageLabels[language] ?? language;

  return (
    <figure className='mt-5 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950'>
      <figcaption className='flex items-center justify-between gap-4 border-b border-neutral-800 px-4 py-2.5 text-xs'>
        <span className='min-w-0 truncate font-mono text-neutral-300'>
          {title ?? label}
        </span>
        <span className='shrink-0 text-neutral-500'>{title && label}</span>
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={`${title ?? label} code`}
        className='overflow-x-auto p-4 font-mono text-[13px] leading-6 text-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-500'
      >
        <code>{highlight(code, language)}</code>
      </pre>
    </figure>
  );
}
