export type PersonalProject = {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  repository: string;
  isPrivate: boolean;
  website?: string;
  image: string;
  imageAlt: string;
};

export const personalProjects: PersonalProject[] = [
  {
    slug: 'antara-halaman',
    name: 'Antara Halaman',
    description:
      'A personal reading journal with a night-garden theme. Organize novels by genre, track reading progress, and explore book details in an interactive reader. A Gemini-powered reading companion supports book discussions, mood-based recommendations, and summaries.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Go',
      'GORM',
      'SQLite',
      'PostgreSQL',
      'Neon',
      'Netlify',
      'Gemini API',
    ],
    repository: 'https://github.com/amaliartnaa/antara-halaman',
    isPrivate: true,
    website: 'https://antarahalaman.netlify.app/',
    image: '/images/projects/antara-halaman.jpg',
    imageAlt:
      'Antara Halaman website homepage with a night garden, moon, and reading mood selector',
  },
  {
    slug: 'sea-catering',
    name: 'SEA Catering',
    description:
      'A full-stack healthy meal subscription platform built for the Software Engineering Academy program at COMPFEST 17, Universitas Indonesia. Users can explore meal plans, customize subscriptions, and manage them through a personal dashboard. An admin dashboard provides business metrics and interactive charts.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Prisma',
      'PostgreSQL',
      'Supabase',
      'Recharts',
    ],
    repository: 'https://github.com/amaliartnaa/sea-catering',
    isPrivate: false,
    website: 'https://cateringsea.vercel.app/',
    image: '/images/projects/sea-catering.jpg',
    imageAlt:
      'SEA Catering website homepage showing healthy meal subscriptions and a food banner',
  },
];
