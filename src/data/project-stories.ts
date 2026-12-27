import { foreCoffeeStory } from '@/data/fore-coffee-story';
import { miningOperationsConcepts } from '@/data/mining-operations-concepts';
import { miningOperationsProcess } from '@/data/mining-operations-process';
import { packageDeliveryStory } from '@/data/package-delivery-story';
import { satoriaCareerStory } from '@/data/satoria-career-story';
import { sicatatStory } from '@/data/sicatat-story';
import { sunflowerDiseaseStory } from '@/data/sunflower-disease-story';
import { todolistDevopsStory } from '@/data/todolist-devops-story';

export type StoryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Shows the image as a printed photo with a white border. */
  print?: boolean;
};

type StorySection = { title: string; body: string };

export type CodeSnippetData = {
  title: string;
  language:
    | 'sql'
    | 'dax'
    | 'm'
    | 'bash'
    | 'python'
    | 'ts'
    | 'yaml'
    | 'dockerfile'
    | 'dart'
    | 'java'
    | 'html'
    | 'css'
    | 'js';
  code: string;
};

export type ProcessStep = StorySection & {
  images?: StoryImage[];
  /** Places the images that are not prints in two columns. */
  imageGrid?: boolean;
  snippets?: CodeSnippetData[];
  result?: string;
};

export type StoryConcepts = {
  title: string;
  description: string;
  topics: (StorySection & {
    image: StoryImage;
    terms: { term: string; meaning: string }[];
    note?: string;
  })[];
};

export type StorySources = {
  title: string;
  description: string;
  groups: {
    title: string;
    items: { title: string; credit: string; note: string; href: string }[];
  }[];
};

export type ProjectStory = {
  slug: string;
  /** Replaces the default names of the sections. */
  sectionLabels?: Partial<
    Record<'overview' | 'process' | 'decisions' | 'gallery', string>
  >;
  overviewTitle?: string;
  nextStepsTitle?: string;
  intro: string;
  context: string;
  scope: string;
  focus: string;
  overview: string[];
  featuredTech?: string[];
  processTitle?: string;
  decisionsTitle?: string;
  galleryTitle?: string;
  takeawaysTitle?: string;
  requestFlow?: {
    title: string;
    description: string;
    steps: StorySection[];
  };
  concepts?: StoryConcepts;
  /** What a course project taught, and where each idea is used. */
  studied?: {
    title: string;
    description: string;
    topics: (StorySection & { usedFor: string })[];
  };
  background?: { title: string; paragraphs: string[] };
  process: ProcessStep[];
  decisions: StorySection[];
  gallery: StoryImage[];
  takeaways: string[];
  nextSteps: string[];
  sources?: StorySources;
};

export const projectStories: ProjectStory[] = [
  satoriaCareerStory,
  sunflowerDiseaseStory,
  todolistDevopsStory,
  sicatatStory,
  packageDeliveryStory,
  foreCoffeeStory,
  {
    slug: 'mining-operations',
    intro:
      'I wanted to go deeper into SQL and Power BI, so I took one week of mining data and followed it all the way from raw tables to a dashboard. Here is how it came together.',
    context: 'Data Analyst for Mining Industry training, ITB',
    scope: 'SQL preparation, data modeling & dashboard design',
    focus: 'Production · Cycle time · Equipment losses',
    processTitle: 'How I built it, from SQL to dashboard',
    decisionsTitle: 'The choices behind the report',
    galleryTitle: 'Inside the report',
    takeawaysTitle: 'What the week of data shows',
    overview: [
      'This project started with a simple goal: I am deepening my skills in SQL and Power BI, and I learn best by building something from start to finish. The Data Analyst for Mining Industry training at Institut Teknologi Bandung (ITB), held on 19–20 December 2026, gave me the right place to do that. I joined the program for two reasons: I am interested in data, and I would also like to build a career in the mining industry.',
      'The data covers seven days of mining activity, from 7 to 13 June 2025. In that one week, 16 excavators and 84 trucks completed 8,180 trips and moved about 760,000 tonnes of material.',
      'With that much going on, I kept coming back to three questions. How much was produced? Which equipment produced it? And where did the time go? Every page of the report helps answer one of them, using the same filters for period, shift, area, equipment, and material.',
    ],
    concepts: miningOperationsConcepts,
    process: miningOperationsProcess,
    decisions: [
      {
        title: 'Use the median and P90 for cycle time',
        body: 'A few very slow cycles can pull an average up and make it misleading. So I show two numbers instead. The median, 28.83 minutes, tells you what a typical cycle looks like. The 90th percentile, 59.78 minutes, reminds you that the slow ones are still there.',
      },
      {
        title: 'Measure productivity per operating hour',
        body: 'If we only look at total tonnage, the machine that ran the longest usually wins. That is not quite fair. HE5012 moved the most material, but HE5015 worked at a higher rate: 871.1 tonnes per operating hour compared with 850.7.',
      },
      {
        title: 'Be open about what the data cannot say',
        body: 'Status records come in segments of up to 15 minutes, so I cannot tell what happened first inside each one. Rather than let the charts suggest more precision than they have, I added notes to the relevant pages.',
      },
    ],
    gallery: [
      {
        src: '/images/projects/stories/mining-equipment.webp',
        alt: 'Equipment Performance page with a productivity scatter chart, excavator ranking, comparison table, and daily trend',
        caption:
          'This page compares the excavators by tonnage, operating hours, productivity, and median cycle time.',
        width: 1944,
        height: 1094,
      },
      {
        src: '/images/projects/stories/mining-cycle-time.webp',
        alt: 'Cycle Time and Bottlenecks page with cycle components, duration distribution, route matrix, and queueing trend',
        caption:
          'Here you can see what makes up a cycle, and how much the durations vary.',
        width: 1944,
        height: 1094,
      },
      {
        src: '/images/projects/stories/mining-time-usage.webp',
        alt: 'Equipment Time Usage and Losses page with time allocation, delay Pareto, shift heatmap, and loss segments',
        caption:
          'This page separates delay, standby, and downtime, then ranks the reasons behind the delays.',
        width: 1944,
        height: 1094,
      },
      {
        src: '/images/projects/stories/mining-equipment-detail.webp',
        alt: 'Equipment Detail page for excavator HE4029 with trends, time allocation, shift timeline, and cycle records',
        caption:
          'And this is a closer look at one machine, HE4029, during the day shift.',
        width: 1944,
        height: 1094,
      },
    ],
    takeaways: [
      'So, what did the week look like? Production peaked on 9 June at about 120,500 tonnes, then slipped a little every day to about 103,800 tonnes on 13 June.',
      'What stood out to me is that downtime cost far more hours than delays: 1,968.6 compared with 601.3. It was also concentrated in certain machines. HE4032 was down for 90.0% of its recorded time, and HE4028 for 79.3%.',
      'As for delays, just two causes, idle stops and shovel delays, make up 55% of the hours. If I had to suggest where to start, it would be there.',
    ],
    nextSteps: [
      'Compare more than one week, to see which patterns keep coming back and which only happened once.',
      'Add production and availability targets, so each number can be read against a goal.',
    ],
  },
  {
    slug: 'antara-halaman',
    intro:
      'Antara Halaman is my personal reading journal. Let me walk you through the part you do not see: the Go backend that keeps the books, protects private notes, and powers an AI reading companion.',
    context: 'Personal reading journal',
    scope: 'Backend development & AI integration',
    focus: 'Go API · Gemini · PostgreSQL',
    featuredTech: [
      'Go',
      'GORM',
      'PostgreSQL',
      'Neon',
      'Gemini API',
      'Tavily',
      'Netlify Functions',
      'SQLite',
    ],
    processTitle: 'How I built the backend and the AI',
    decisionsTitle: 'The choices I made along the way',
    galleryTitle: 'A look at Teman Baca and the shelves',
    takeawaysTitle: 'What I learned from building it',
    overview: [
      'On the surface, Antara Halaman is a calm place to keep track of the novels I read. Behind it, a Go API does most of the work. It looks after the books, the owner’s sessions, the chat history, and every request to the AI, while Next.js takes care of what you see.',
      'One idea shaped almost everything here: visitors may browse, but only the owner may change things. Anyone can explore the collection, while editing, personal notes, and conversations with Teman Baca stay private. The same care applies to the AI. It receives selected book details and recent messages, never the whole journal.',
    ],
    requestFlow: {
      title: 'What happens when you message Teman Baca',
      description:
        'Teman Baca means “reading companion”. Let us follow a single message, from the moment it is sent until the reply appears on the screen.',
      steps: [
        {
          title: 'The message arrives',
          body: 'The interface sends the message to the Go API, together with the selected book, the type of conversation, and whether spoilers are allowed.',
        },
        {
          title: 'The server checks who is asking',
          body: 'Before anything else, the server checks the owner session, the origin, the CSRF token, and the input. Then it gathers recent messages and selected public book fields. Private notes and account details are left out.',
        },
        {
          title: 'Limits and reviews come next',
          body: 'AI requests have limits per minute and per day, so usage stays under control. If the conversation is about reviews, the server can also search with Tavily. Results are cached, so the same search does not always need another call.',
        },
        {
          title: 'Gemini gets the question',
          body: 'Go puts together the prompt for that type of conversation and calls Gemini with a time limit. The API credentials never leave the server.',
        },
        {
          title: 'The reply is saved and shown',
          body: 'A successful reply is saved with its sources, then shown on the screen. Because the history is stored, the conversation can be picked up again later.',
        },
      ],
    },
    process: [
      {
        title: 'Move the collection from browser storage to a Go API',
        body: 'In the early version, every change lived in the browser through localStorage. It worked, but the data stayed on that one browser. So I built a Go HTTP API with GORM and moved the books and reading status into a database. Anyone can read the public data, only the owner can change it, and an import step brings older browser collections along.',
      },
      {
        title: 'Make sure only the owner can edit',
        body: 'Hiding an edit button is not security, so the real checks live on the server. Passwords are hashed with Argon2id, sessions use HttpOnly cookies, and the session tokens are hashed in the database. Every change also goes through origin and CSRF checks. Registration is limited to the first owner, and public responses leave out private notes.',
      },
      {
        title: 'Bring in Gemini, carefully',
        body: 'Teman Baca can discuss a book, suggest something for your mood, write a summary, or talk about reviews. For each of these, Go checks the request, picks a limited set of public book fields, and adds recent messages and the spoiler preference. Only then does it contact Gemini.',
      },
      {
        title: 'Add reviews and a memory',
        body: 'For reviews, Tavily finds excerpts along with links to their sources. Conversations are stored privately, so the owner can list, continue, start, or delete them. I also added version checks, for the moment when the same chat is open in two tabs and both try to change it.',
      },
      {
        title: 'Prepare for things going wrong',
        body: 'External services can be slow or fail, so every call has a timeout and a limit on how much it reads. Request counters are stored in the database to enforce the AI limits. For testing, I use mocked replies to check quotas, privacy, conflicts, deletion, and sources without spending the real AI quota.',
      },
      {
        title: 'Get it ready to go online',
        body: 'I still use SQLite when working locally, while the hosted version uses PostgreSQL through Neon. A small adapter lets the same Go API run on Netlify Functions. Since a function’s files are only temporary, the books, sessions, and chats all live in the database.',
      },
    ],
    decisions: [
      {
        title: 'Keep the AI provider behind the Go API',
        body: 'The browser never talks to Gemini directly. The server holds the credentials, chooses the context, applies the limits, and handles errors. That gives me one place to set the rules before a message goes out.',
      },
      {
        title: 'Separate public data from private context',
        body: 'Being able to browse the shelves should not mean being able to edit them or read someone’s conversations. The API sends only public book fields to the AI, and keeps personal notes, account details, and session secrets out of the request.',
      },
      {
        title: 'Let the database have the final say',
        body: 'The collection, sessions, quotas, and successful conversations all live in the database. When a chat is resumed, it continues from the stored history. If an old tab tries to overwrite something newer, the version check stops it.',
      },
      {
        title: 'Be clear about what is AI and what is not',
        body: 'The quick mood suggestions simply match book tags, with no AI involved. Gemini recommendations are a separate feature for the owner, with their own context and limits. When reviews are used, I show excerpts and links, because an AI answer should not be treated as a source on its own.',
      },
    ],
    gallery: [
      {
        src: '/images/projects/stories/antara-ai-chat.webp',
        alt: 'Teman Baca AI chat answering a question about Before the Coffee Gets Cold, with topic settings and saved conversation status',
        caption:
          'Here is Teman Baca discussing a book. You can choose the topic and the book, allow or avoid spoilers, and turn on review search.',
        width: 2044,
        height: 1510,
      },
      {
        src: '/images/projects/stories/antara-library.jpg',
        alt: 'Antara Halaman genre shelves with reading-status filters and illustrated book spines',
        caption:
          'These are the public shelves. Teman Baca can use the titles, authors, genres, and descriptions here, but never the personal notes.',
        width: 1280,
        height: 1100,
      },
      {
        src: '/images/projects/stories/antara-reader.jpg',
        alt: 'The paginated Antara Halaman book view showing a sample book synopsis',
        caption:
          'This is what visitors see when they open a book. Editing and private conversations are kept for the owner.',
        width: 1280,
        height: 1209,
      },
    ],
    takeaways: [
      'Moving from browser storage to a backend made me think about questions I could skip before. Who owns this data? Where does it live? What happens when something fails? Importing old books, keeping URLs stable, and checking input on the server all came from those questions.',
      'I also learned that an AI feature is much more than its prompt. What the model may see, how the history stays consistent, and how much it may use matter just as much. Mocked tests let me check all of that without using the real quota.',
      'And serverless hosting taught me not to rely on the machine itself. Functions come and go, so anything worth keeping belongs in a shared database.',
    ],
    nextSteps: [
      'Improve account recovery and keep database migrations versioned.',
      'See how useful the recommendations, review sources, and conversations are in everyday use.',
    ],
  },
  {
    slug: 'sea-catering',
    intro:
      'Choosing a healthy meal should be easy, and so should managing the subscription afterwards. This is how I brought both into one application, for customers and administrators alike.',
    context: 'COMPFEST 17 · SEA program',
    scope: 'Full-stack web application',
    focus: 'Subscriptions & dashboards',
    overview: [
      'I built SEA Catering for the Software Engineering Academy program at COMPFEST 17, Universitas Indonesia. The idea is a healthy catering service where you can look through meal plans, shape your own subscription, and share a testimonial, all in one place.',
      'There are two sides to it. Customers see the service, the meals, and their own subscriptions. Administrators get a separate dashboard with business numbers and charts. Most of the work was making both sides feel like one application.',
    ],
    process: [
      {
        title: 'Start with the food',
        body: 'People come for the meals, so that is where I started. The homepage introduces the service, and the catalogue shows each plan with a photo, a description, and the price per meal. If you want to know more, the details open in a dialog, so you never lose your place.',
      },
      {
        title: 'Connect the pages to real data',
        body: 'I used Next.js for both the pages and the API routes, so everything stays in one codebase. Prisma then connects it to a PostgreSQL database on Supabase. Accounts, subscriptions, and testimonials all go through there.',
      },
      {
        title: 'Follow the subscription after sign-up',
        body: 'When you fill in the subscription form, the price updates as you make your choices. After that, you can pause, cancel, or resume the subscription from your own dashboard. Role-based access keeps the customer and administrator areas apart.',
      },
      {
        title: 'Give administrators the full picture',
        body: 'The admin dashboard shows new subscriptions, monthly recurring revenue, reactivations, and active subscriptions. A date filter and Recharts visualizations make them easier to explore. Along the way, I also reorganized the interface into reusable components, following an atomic design structure.',
      },
    ],
    decisions: [
      {
        title: 'Keep everything in one application',
        body: 'With Next.js handling both the pages and the API routes, there is only one application to deploy. The interface and the server logic also share the same TypeScript codebase, while Prisma connects them to a separate PostgreSQL database.',
      },
      {
        title: 'Show details without losing your place',
        body: 'Opening a new page for every meal plan would make comparing them tiring. A dialog keeps the catalogue right behind it, so you can look, close, and continue. The same cards and shared components are used across different screen sizes.',
      },
      {
        title: 'Remember that a subscription keeps going',
        body: 'Submitting the form is only the beginning. People pause, come back, or decide to stop, so I treated those actions as part of the product. The customer and admin dashboards then show the same data from two points of view.',
      },
    ],
    gallery: [
      {
        src: '/images/projects/stories/sea-meal-plans.jpg',
        alt: 'SEA Catering meal-plan catalogue showing photos, prices, and detail buttons',
        caption:
          'Each card puts the photo, purpose, and price together, so the plans are easy to compare.',
        width: 1280,
        height: 1000,
      },
      {
        src: '/images/projects/stories/sea-plan-detail.jpg',
        alt: 'A SEA Catering Diet Plan detail dialog over the meal-plan catalogue',
        caption:
          'The details open on top of the catalogue, so you can close them and keep looking.',
        width: 1280,
        height: 900,
      },
    ],
    takeaways: [
      'What I took from this project is how closely everything is connected. The meal catalogue, the forms, the permissions, and the dashboards all depend on the same data model. One choice in the interface becomes a record in the database, and later a number on a chart.',
      'Reorganizing the components also reminded me that building a feature is only half of the work. Shared, reusable parts are what keep the pages consistent as the application grows.',
    ],
    nextSteps: [
      'Add more automated tests for subscription changes and dashboard calculations.',
      'Ask people to try the form and the meal catalogue, then improve them based on their feedback.',
    ],
  },
];
