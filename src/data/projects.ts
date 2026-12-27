export type PersonalProject = {
  slug: string;
  /** The tab on the Projects page. Defaults to Personal. */
  category?: 'Personal' | 'College';
  name: string;
  description: string;
  tech: string[];
  repository?: string;
  isPrivate: boolean;
  website?: string;
  image: string;
  imageAlt: string;
  imageSize?: { width: number; height: number };
  imageCaption?: string;
  /** Shown in phone frames on the project card, instead of the laptop. */
  phoneScreens?: { src: string; alt: string }[];
};

type InternshipProject = {
  slug: string;
  name: string;
  company: string;
  role: string;
  timeline: string;
  description: string;
  tech: string[];
  image: string;
  imageAlt: string;
  imageSize: { width: number; height: number };
  imageCaption: string;
};

export const internshipProjects: InternshipProject[] = [
  {
    slug: 'satoria-career',
    name: 'Satoria Career Website',
    company: 'Satoria Group',
    role: 'Information Technology Developer',
    timeline: 'Aug 2025 – Dec 2025',
    description:
      'A full-stack recruitment platform developed during my first internship, at Satoria Group. The website supports seven HR process stages, from candidate registration and screening to multi-stage evaluation and employee data synchronization with the company’s HRMS. I developed responsive interfaces and integrated frontend components with backend APIs throughout an agile development cycle with the IT and HR teams.',
    tech: ['Next.js', 'TypeScript', 'Laravel'],
    image: '/images/projects/satoria-career.webp',
    imageAlt:
      'Satoria Career Website homepage with job navigation and the headline Level Up Your Career with Satoria Group',
    imageSize: { width: 1600, height: 764 },
    imageCaption: 'The homepage that candidates see first.',
  },
];

export const personalProjects: PersonalProject[] = [
  {
    slug: 'sunflower-disease',
    category: 'College',
    name: 'Sunflower Disease Classification',
    description:
      'My undergraduate final project at ITS, a model that recognizes sunflower diseases from photos. It combines deep learning and machine learning: VGG19 turns each photo into features, and K-Nearest Neighbors decides the class. The model reached 97.21% accuracy on 359 test photos across five classes, and I received an A for the course.',
    tech: [
      'Python',
      'TensorFlow',
      'scikit-learn',
      'Keras',
      'OpenCV',
      'pandas',
      'Google Colab',
    ],
    repository:
      'https://github.com/amaliartnaa/vgg19-knn-sunflower-disease-classification',
    isPrivate: false,
    image: '/images/projects/sunflower-disease.jpg',
    imageAlt:
      'Grid of sunflower photos grouped into healthy flower, healthy leaf, downy mildew, leaf scars, and gray mold',
    imageSize: { width: 1600, height: 900 },
    imageCaption:
      'Photos from the five classes the model learned to recognize.',
  },
  {
    slug: 'mining-operations',
    name: 'Mining Operations Dashboard',
    description:
      'A five-page Power BI report built as part of the Data Analyst for Mining Industry training at Institut Teknologi Bandung (ITB). It follows one week of mining activity, from daily production to individual haul cycles. It compares excavator productivity, breaks down cycle time, and shows where equipment hours are lost to delay, standby, and downtime.',
    tech: ['Power BI', 'SQL Server', 'T-SQL', 'DAX'],
    isPrivate: true,
    image: '/images/projects/mining-operations.webp',
    imageAlt:
      'Mining Operations dashboard overview with production KPIs, daily tonnage, excavator ranking, cycle time, equipment time usage, and a delay Pareto chart',
    imageSize: { width: 1944, height: 1094 },
    imageCaption:
      'The Overview page, exported from Power BI Desktop with no filters applied.',
  },
  {
    slug: 'antara-halaman',
    name: 'Antara Halaman',
    description:
      'A personal reading journal where I keep track of the novels I read and chat about them with an AI companion. Books are organized by genre, with reading progress and an interactive reader for the details. The companion, Teman Baca, uses Gemini to discuss books, suggest one that fits the mood, and write summaries. The backend is written in Go.',
    tech: [
      'Next.js',
      'TypeScript',
      'Go',
      'Tailwind CSS',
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
    slug: 'todolist-devops',
    category: 'College',
    name: 'To-Do List DevOps',
    description:
      'A team project for the Operation and System Development course at ITS. The app is a simple to-do list, and the focus is the automation around it. Every change is checked and tested by GitHub Actions, packed with Docker, and deployed to Google Cloud Run, while Sentry keeps an eye on errors.',
    tech: [
      'GitHub Actions',
      'Docker',
      'Google Cloud Run',
      'Cloud SQL',
      'Sentry',
      'Vitest',
      'Next.js',
      'TypeScript',
      'Express',
      'MySQL',
    ],
    repository: 'https://github.com/amaliartnaa/todolist-devops',
    isPrivate: false,
    image: '/images/projects/todolist-devops.png',
    imageAlt:
      'To-do list app with a form for new tasks and a list of tasks labelled by category, priority, and date',
    imageSize: { width: 1600, height: 900 },
    imageCaption: 'The to-do list app, running locally with sample tasks.',
  },
  {
    slug: 'sicatat',
    category: 'College',
    name: 'SiCatat',
    description:
      'A mobile note-taking app for students, built by a team of five as the final project of the Emerging Technology course at ITS. Notes can have tags, photos, documents, and reminders. Each user has their own account, and the notes are stored online with Firebase.',
    tech: [
      'Flutter',
      'Dart',
      'Firebase Authentication',
      'Cloud Firestore',
      'Local Notifications',
    ],
    repository: 'https://github.com/amaliartnaa/FP-Teknologi-Berkembang',
    isPrivate: false,
    image: '/images/projects/sicatat.webp',
    imageAlt:
      'Three SiCatat screens: a list of colored notes, the details of one note, and note statistics',
    imageSize: { width: 1600, height: 900 },
    imageCaption:
      'The home page, a note, and the statistics page, shown with sample notes.',
    phoneScreens: [
      {
        src: '/images/projects/sicatat-home.webp',
        alt: 'SiCatat home page with a list of colored notes',
      },
      {
        src: '/images/projects/sicatat-detail.webp',
        alt: 'SiCatat note about integrals with a tag, an attachment, and a reminder',
      },
    ],
  },
  {
    slug: 'package-delivery',
    category: 'College',
    name: 'Package Delivery System',
    description:
      'A Java program that handles a package delivery from start to finish, built as the final project of the Algorithms and Data Structures course at ITS. It finds the shortest distance between cities with Dijkstra’s algorithm, keeps locations in a binary search tree, and checks which delivery services a package may use.',
    tech: [
      'Java',
      'Graph',
      'Dijkstra’s Algorithm',
      'Binary Search Tree',
      'OOP',
    ],
    repository:
      'https://github.com/amaliartnaa/package-delivery-information-system',
    isPrivate: false,
    image: '/images/projects/package-delivery.webp',
    imageAlt:
      'Two terminal windows: the menu of the delivery program, and a delivery summary from Surabaya to Jakarta',
    imageSize: { width: 1600, height: 900 },
    imageCaption:
      'The menu and a delivery summary, from running the program with sample data.',
  },
  {
    slug: 'fore-coffee',
    category: 'College',
    name: 'Fore Coffee Landing Page',
    description:
      'A one-page website about Fore Coffee, made for the midterm evaluation of the Web Programming course at ITS. It is built with HTML, CSS, JavaScript, and Bootstrap, from the navigation bar to a contact form that checks what visitors type. This is a class exercise, not the official Fore Coffee website.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repository: 'https://github.com/amaliartnaa/uts-pweb',
    isPrivate: false,
    website: 'https://amaliartnaa.github.io/uts-pweb/',
    image: '/images/projects/fore-coffee.webp',
    imageAlt:
      'Fore Coffee landing page with the headline Grind The Essentials beside a cup of latte',
    imageSize: { width: 1600, height: 900 },
    imageCaption: 'The first thing visitors see on the page.',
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

/** Every project that has its own story page. */
export const storyProjects: (Omit<PersonalProject, 'category'> & {
  category?: PersonalProject['category'] | 'Internship';
})[] = [
  ...personalProjects,
  ...internshipProjects.map((project) => ({
    ...project,
    category: 'Internship' as const,
    isPrivate: true,
  })),
];
