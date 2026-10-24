export type StoryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type StorySection = { title: string; body: string };

export type ProjectStory = {
  slug: string;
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
  process: StorySection[];
  decisions: StorySection[];
  gallery: StoryImage[];
  takeaways: string[];
  nextSteps: string[];
};

export const projectStories: ProjectStory[] = [
  {
    slug: 'antara-halaman',
    intro:
      'Building the Go backend behind a personal reading journal, with owner-only access, persistent book and chat data, and a Gemini-powered reading companion.',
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
    processTitle: 'Building the backend and AI layer',
    decisionsTitle: 'The boundaries behind the experience',
    galleryTitle: 'Teman Baca and the collection behind it',
    takeawaysTitle: 'Bringing data, access, and AI together',
    overview: [
      'The central engineering work in Antara Halaman is the Go API that connects a reading collection to persistent storage and an AI reading companion. It manages books, owner sessions, conversation history, and external AI requests behind a Next.js interface.',
      'The backend separates public browsing from owner-only actions. Visitors can explore the collection, while editing, personal notes, and Teman Baca conversations have different access boundaries. The AI integration builds a controlled request from selected book data and recent conversation history, rather than sending the entire journal to a provider.',
    ],
    requestFlow: {
      title: 'How the backend powers Teman Baca',
      description:
        'A chat message passes through access checks, book-context selection, provider orchestration, and persistence before the interface displays the result.',
      steps: [
        {
          title: 'Receive the owner’s request',
          body: 'The interface sends the message, selected book, conversation mode, and spoiler preference to the Go API.',
        },
        {
          title: 'Validate access and build context',
          body: 'The server checks the owner session, origin, CSRF token, and input. It loads recent conversation history and selected public book fields, leaving private notes and account details out of the model context.',
        },
        {
          title: 'Check quotas and optional review sources',
          body: 'Persistent per-minute and daily limits bound AI requests. Review mode can use Tavily search with cached results, so repeated searches do not always require another provider call.',
        },
        {
          title: 'Call Gemini from the backend',
          body: 'Go assembles the mode-specific prompt and bounded context, then calls Gemini with a request timeout. Provider credentials remain on the server.',
        },
        {
          title: 'Save and return the conversation',
          body: 'Successful replies and their sources are saved with the owner’s conversation. The interface displays the response, and the stored history supports continuing the chat later.',
        },
      ],
    },
    process: [
      {
        title: 'Move the collection from browser storage to a Go API',
        body: 'The early frontend stored changes in localStorage. A Go HTTP API with GORM moves books and reading status into a database, adds payload validation, and provides public reads alongside owner-only changes. An explicit import flow carries older browser collections into the database.',
      },
      {
        title: 'Implement owner access and session handling',
        body: 'The backend uses Argon2id password hashing, HttpOnly session cookies, hashed session tokens in the database, and origin and CSRF checks for changes. First-owner setup limits registration, while public book responses omit private notes. These checks live on the server rather than relying on hidden interface controls.',
      },
      {
        title: 'Build the server-side Gemini integration',
        body: 'Teman Baca supports discussion, mood recommendations, summaries, and review conversations. Go validates the request, selects a bounded set of public book fields, and combines them with recent conversation history and the spoiler preference before contacting Gemini.',
      },
      {
        title: 'Add review search and persistent chat history',
        body: 'Tavily search supplies review excerpts and source links for the review flow, with caching to reduce repeated lookups. Conversations and their sources are stored privately, with list, continue, new-chat, and delete actions. Version checks handle conflicting changes from another browser tab.',
      },
      {
        title: 'Handle quotas, failures, and backend verification',
        body: 'Database-backed request counters enforce local AI limits, and provider calls have timeouts and bounded response reads. Backend tests use mocked provider responses to exercise quota behavior, private data boundaries, conversation conflicts, deletion, and search-source handling without consuming live AI quota.',
      },
      {
        title: 'Adapt the backend for serverless hosting',
        body: 'SQLite remains available for local development, while PostgreSQL through Neon supports hosted persistence. A Netlify Functions adapter preserves HTTP behavior for the Go API. This keeps books, sessions, and chat history in the database rather than depending on a function’s temporary filesystem.',
      },
    ],
    decisions: [
      {
        title: 'Keep the AI provider behind the Go API',
        body: 'The server owns credentials, context selection, request limits, and provider error handling. This gives the application one place to apply its rules before a message reaches Gemini.',
      },
      {
        title: 'Separate public data from private context',
        body: 'Public browsing does not imply permission to edit books or read conversations. The API selects public book fields for AI context and keeps personal notes, account details, and session secrets out of that request.',
      },
      {
        title: 'Make persistence the source of truth',
        body: 'The database holds the collection, sessions, quotas, and successful conversations. Resuming a chat uses stored history, and version checks prevent a stale browser tab from silently replacing newer conversation state.',
      },
      {
        title: 'Distinguish tag matching from generated recommendations',
        body: 'Quick mood suggestions use local book tags. Gemini-powered recommendations are a separate owner feature, with explicit context and quota checks. Review search adds excerpts and links rather than treating a generated answer as a source by itself.',
      },
    ],
    gallery: [
      {
        src: '/images/projects/stories/antara-ai-chat.png',
        alt: 'Teman Baca AI chat answering a question about Before the Coffee Gets Cold, with topic settings and saved conversation status',
        caption:
          'An example book discussion in Teman Baca, with topic and book selection, spoiler and review-search settings, a generated reply, and saved conversation status.',
        width: 2044,
        height: 1510,
      },
      {
        src: '/images/projects/stories/antara-library.jpg',
        alt: 'Antara Halaman genre shelves with reading-status filters and illustrated book spines',
        caption:
          'The public collection supplies book titles, authors, genres, and descriptions that can be selected as context for Teman Baca. Personal notes are excluded from AI context.',
        width: 1280,
        height: 1100,
      },
      {
        src: '/images/projects/stories/antara-reader.jpg',
        alt: 'The paginated Antara Halaman book view showing a sample book synopsis',
        caption:
          'The book view presents public collection data. Owner-only editing and private conversation history remain separate server-controlled workflows.',
        width: 1280,
        height: 1209,
      },
    ],
    takeaways: [
      'Moving from browser storage to a backend makes data ownership, persistence, and failure recovery explicit. Book imports, stable URLs, and server-side validation connect interface changes to durable application state.',
      'An AI feature includes context boundaries, provider orchestration, history consistency, and resource limits as well as the prompt itself. Mocked provider tests make those behaviors testable without spending external API quota.',
      'Serverless deployment also changes the persistence boundary: function instances can come and go, so the collection, sessions, and conversations must live in a shared database.',
    ],
    nextSteps: [
      'Continue improving account recovery and versioned database migrations.',
      'Evaluate recommendation relevance, review-source quality, and conversation behavior through real use.',
    ],
  },
  {
    slug: 'sea-catering',
    intro:
      'Connecting the journey from choosing a healthy meal to managing a subscription, with one application for customers and administrators.',
    context: 'COMPFEST 17 · SEA program',
    scope: 'Full-stack web application',
    focus: 'Subscriptions & dashboards',
    overview: [
      'SEA Catering is a full-stack catering application developed for the Software Engineering Academy program at COMPFEST 17, Universitas Indonesia. It brings meal discovery, subscription customization, account access, testimonials, and business reporting into one application.',
      'The customer-facing pages explain the service and its meal plans. Account-based workflows then support subscription management, while administrators have a separate dashboard for business metrics and charts.',
    ],
    process: [
      {
        title: 'Shape the meal-discovery experience',
        body: 'The homepage introduces the service, and the meal-plan catalogue presents the available options with photos, descriptions, and per-meal pricing. Detail dialogs provide more information without sending visitors away from the catalogue.',
      },
      {
        title: 'Connect the interface to application data',
        body: 'Next.js App Router and API Routes keep the frontend and backend logic in one codebase. Prisma provides the database interface to PostgreSQL hosted on Supabase, connecting the account, subscription, and testimonial workflows.',
      },
      {
        title: 'Support the subscription lifecycle',
        body: 'The subscription form combines configurable choices with live price updates. Authenticated users can view their subscriptions and pause, cancel, or resume them from their dashboard. Role-based access separates customer workflows from administration.',
      },
      {
        title: 'Extend the application for administration',
        body: 'The admin dashboard brings together new subscriptions, monthly recurring revenue, reactivations, and active subscriptions. Date-range filtering and Recharts visualizations support exploration of those metrics. The repository also records a refactor toward reusable components with an atomic design structure.',
      },
    ],
    decisions: [
      {
        title: 'One application, connected workflows',
        body: 'Using Next.js for both pages and API routes keeps the application in one deployment, with Prisma connecting it to a separate PostgreSQL database. The interface and server-side logic share the TypeScript codebase.',
      },
      {
        title: 'Details without losing context',
        body: 'Meal-plan dialogs let visitors inspect a plan while keeping the catalogue in the background. Consistent cards and shared UI components support the same flow across different screen sizes.',
      },
      {
        title: 'Treat subscriptions as ongoing state',
        body: 'Subscriptions continue beyond the initial form submission. Pause, resume, and cancellation actions make their lifecycle part of the product, and the dashboards expose different views of that same business data.',
      },
    ],
    gallery: [
      {
        src: '/images/projects/stories/sea-meal-plans.jpg',
        alt: 'SEA Catering meal-plan catalogue showing photos, prices, and detail buttons',
        caption:
          'Meal-plan cards put the photo, purpose, and price together so visitors can compare options.',
        width: 1280,
        height: 1000,
      },
      {
        src: '/images/projects/stories/sea-plan-detail.jpg',
        alt: 'A SEA Catering Diet Plan detail dialog over the meal-plan catalogue',
        caption:
          'A detail dialog expands the selected plan while keeping the catalogue context visible.',
        width: 1280,
        height: 900,
      },
    ],
    takeaways: [
      'Meal discovery, forms, account permissions, and dashboards all depend on a consistent data model. Connecting them makes the relationships between UI choices, database records, and business metrics visible.',
      'The component refactor highlights the maintenance side of product development: shared primitives and reusable sections help keep an expanding set of pages consistent.',
    ],
    nextSteps: [
      'Add broader automated coverage for subscription state changes and dashboard calculations.',
      'Evaluate the form and meal-discovery flow through usability feedback.',
    ],
  },
];
