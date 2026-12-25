import { getBlogPosts } from '@/lib/blog';
import { createShareImage } from '@/lib/share-image';

import { blogConfig } from '@/constant/blog';
import { siteConfig } from '@/constant/config';

// The names end in .png, so the trailing slash redirect does not apply.
// Some chat apps do not follow a redirect to a preview image.
export const dynamic = 'force-static';
export const dynamicParams = false;

function getImages() {
  return [
    { file: 'home.png', title: "I'm Amel", text: siteConfig.intro },
    {
      file: 'blog.png',
      title: blogConfig.title,
      text: blogConfig.description,
    },
    ...getBlogPosts().map((post) => ({
      file: `note-${post.slug}.png`,
      label: `${blogConfig.title} · ${post.category}`,
      title: post.title,
    })),
  ];
}

export function generateStaticParams() {
  return getImages().map(({ file }) => ({ file }));
}

export function GET(
  _request: Request,
  { params }: { params: { file: string } }
) {
  const image = getImages().find(({ file }) => file === params.file);
  if (!image) return new Response('Not found', { status: 404 });
  return createShareImage(image);
}
