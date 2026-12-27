import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

import { countReadingMinutes } from '@/lib/reading-time';

import { type BlogCategory, blogCategories } from '@/constant/blog';

export type BlogPostSummary = {
  slug: string;
  title: string;
  summary: string;
  category: BlogCategory;
  /** Up to three short labels, such as Power BI. */
  tags: string[];
  /** Optional card image, as a path inside public. */
  cover?: string;
  /** Optional landscape version for the home page. Defaults to the cover. */
  wideCover?: string;
  /** ISO date, such as 2027-01-15. */
  date: string;
  readingMinutes: number;
  draft: boolean;
};

export type BlogPost = BlogPostSummary & { content: string };

const postsDirectory = path.join(process.cwd(), 'content/blog');
const fileNamePattern = /^[a-z0-9]+(-[a-z0-9]+)*\.md$/;

function readPost(fileName: string): BlogPost {
  const source = fs.readFileSync(path.join(postsDirectory, fileName), 'utf8');
  const { data, content } = matter(source);
  const fail = (message: string): never => {
    throw new Error(`content/blog/${fileName}: ${message}`);
  };

  const readText = (field: 'title' | 'summary') => {
    const value: unknown = data[field];
    return typeof value === 'string' && value.trim()
      ? value.trim()
      : fail(`add a ${field}`);
  };
  const readTags = (): string[] => {
    const value: unknown = data.tags ?? [];
    return Array.isArray(value) &&
      value.length <= 3 &&
      value.every((tag) => typeof tag === 'string' && tag.trim())
      ? value.map((tag: string) => tag.trim())
      : fail('tags must be a list of up to three, such as [Power BI, HTML]');
  };
  const readImage = (field: 'cover' | 'wideCover'): string | undefined => {
    const value: unknown = data[field];
    if (value === undefined) return undefined;
    return typeof value === 'string' && value.startsWith('/images/')
      ? value
      : fail(`${field} must be an image path, such as /images/blog/photo.jpg`);
  };
  const date = new Date(data.date ?? Number.NaN);
  if (Number.isNaN(date.getTime())) fail('add a date, such as 2027-01-15');

  return {
    slug: fileName.replace(/\.md$/, ''),
    title: readText('title'),
    summary: readText('summary'),
    category:
      blogCategories.find((item) => item === data.category) ??
      fail(`category must be one of ${blogCategories.join(', ')}`),
    tags: readTags(),
    cover: readImage('cover'),
    wideCover: readImage('wideCover'),
    date: date.toISOString().slice(0, 10),
    readingMinutes: countReadingMinutes(content),
    draft: data.draft === true,
    content,
  };
}

/** Newest first. Drafts appear only in local development. */
export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileNamePattern.test(fileName))
    .map(readPost)
    .filter(({ draft }) => !draft || process.env.NODE_ENV === 'development')
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug);
}
