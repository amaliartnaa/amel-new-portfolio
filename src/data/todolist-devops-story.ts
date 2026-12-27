import type { ProjectStory } from '@/data/project-stories';

// Facts come from the todolist-devops repository and the team's project
// documentation. Snippets are trimmed from the final version of the code.
export const todolistDevopsStory: ProjectStory = {
  slug: 'todolist-devops',
  intro:
    'A to-do list is a small app, and that was the point. With an app this simple, my team could spend its energy on everything that happens after the code is written: checking it, packing it, shipping it, and watching it run.',
  context: 'Team of four · Operation and System Development course, ITS',
  scope: 'CI/CD pipeline, containers, cloud deployment & monitoring',
  focus: 'GitHub Actions · Docker · Google Cloud Run',
  featuredTech: [
    'GitHub Actions',
    'Docker',
    'Google Cloud Run',
    'Sentry',
    'Next.js',
    'Express',
  ],
  processTitle: 'How a code change reached the internet',
  decisionsTitle: 'The choices behind the pipeline',
  galleryTitle: 'After the deployment',
  takeawaysTitle: 'What I learned, and what I would improve',
  overview: [
    'This was the final project for the Operation and System Development course, built by a team of four between late May and June 2025. The app itself does what you would expect. You can add a task, give it a category and a priority, edit it, delete it, and sort the list.',
    'The real subject was DevOps. Without automation, releasing an app means running the checks, building it, copying it to a server, and hoping that no step was forgotten. We wanted a single push to GitHub to take care of all of that.',
    'So the project has two halves. One is the app: a Next.js frontend, an Express backend, and a MySQL database. The other is the path around it: GitHub Actions checks the code, Docker packs it, Google Cloud Run serves it, and Sentry reports what goes wrong. My part was mostly in the app, the pipeline, and getting the deployment to work.',
  ],
  process: [
    {
      title: 'Draw the route first',
      body: 'Every change follows the same route. It starts on a laptop, goes to GitHub, passes the automatic checks, becomes a Docker image, and ends up running on Google Cloud. The first half is called continuous integration, or CI: making sure new code is safe to add. The second half is continuous deployment, or CD: getting that code to the people who use it.',
      images: [
        {
          src: '/images/projects/stories/devops-pipeline.jpg',
          alt: 'Pipeline diagram from a developer to GitHub, a CI build, a CD build that pushes a Docker image, a deployment to Cloud Run, and error logs sent to Sentry',
          caption:
            'The pipeline diagram from our project documentation. It shows the plan, and a few details changed as we built it.',
          width: 1351,
          height: 653,
        },
      ],
    },
    {
      title: 'Split the work into small pieces',
      body: 'With four people in one repository, the first thing to organize was ourselves. We used a kanban board in GitHub Projects, so everyone could see what was waiting, in progress, and done. Bigger tasks became issues, such as “setup docker”, “setup unit test”, and “add monitoring”. Most of them were built on their own branch, then merged through a pull request.',
    },
    {
      title: 'Build an app small enough to finish',
      body: 'The frontend uses Next.js and HeroUI. The backend is a small Express server with four jobs: read, add, edit, and delete tasks. It stores them in a MySQL database on Google Cloud SQL. The database address and password are read from environment variables, so the same code can run on a laptop and in the cloud without being changed.',
      snippets: [
        {
          title: 'Adding a task, on the backend',
          language: 'ts',
          code: `router.post("/", async (req, res) => {
  try {
    const { text, category, priority } = req.body;
    const date = new Date().toISOString().split("T")[0];

    const [result] = await db.query<any>(
      "INSERT INTO todos (text, category, priority, date, completed) VALUES (?, ?, ?, ?, ?)",
      [text, category, priority, date, false],
    );

    // Read the new row back, then send it to the frontend
    const [rows] = await db.query<TodoRow[]>(
      "SELECT * FROM todos WHERE id = ?",
      [result.insertId],
    );
    res.status(201).json(rows[0]);
  } catch (err: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});`,
        },
      ],
      result:
        'The question marks matter. They keep what a user types separate from the SQL command, which protects the database from SQL injection.',
    },
    {
      title: 'Agree on how to write a commit',
      body: 'A commit message is a note to the next person who reads the code. We used Husky, which runs a command whenever someone commits, together with commitlint, which checks the message. A message has to start with its type, such as “feat” for a new feature or “fix” for a repair. We were not perfect at it, and a few messages in our history still say things like “minor”.',
      snippets: [
        {
          title: 'The hook that checks each commit message',
          language: 'bash',
          code: `# .husky/commit-msg
npx --no-install commitlint --edit "$1"`,
        },
      ],
    },
    {
      title: 'Let a machine check the code',
      body: 'Four people writing in one repository can easily end up with four styles. On every push or pull request to the main branch, GitHub Actions starts two jobs side by side. One looks at quality: ESLint for suspicious code, TypeScript for mismatched types, and Prettier for formatting. The other runs the unit tests with Vitest. Nobody has to remember to run them, and nobody has to be the strict one in the group chat.',
      snippets: [
        {
          title: 'The two checking jobs',
          language: 'yaml',
          code: `jobs:
  code-checks:
    runs-on: ubuntu-latest
    steps:
      # checkout, pnpm, and Node.js setup
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm format:check

  test:
    runs-on: ubuntu-latest
    steps:
      # the same setup
      - run: pnpm install
      - run: pnpm test`,
        },
      ],
    },
    {
      title: 'Write the first tests',
      body: 'A unit test checks one small part of the app on its own. We tested the task list with Vitest and React Testing Library, using two made-up tasks. The first test checks that both tasks appear on the screen. The second clicks a checkbox and checks that the list is asked to change.',
      snippets: [
        {
          title: 'Click the checkbox, expect a change',
          language: 'ts',
          code: `it("calls onToggle when checkbox is clicked", () => {
  render(
    <TodoList
      setTodos={mockSetTodos}
      todos={mockTodos}
      onDelete={mockOnDelete}
      onEdit={mockOnEdit}
    />,
  );

  const checkbox = screen.getAllByRole("checkbox")[0];
  fireEvent.click(checkbox);

  expect(mockSetTodos).toHaveBeenCalled();
});`,
        },
      ],
    },
    {
      title: 'Pack the app into containers',
      body: 'An app that works on my laptop can still fail on a server, because the two are never quite the same. Docker solves this by packing the app together with everything it needs. We made two images, one for the frontend and one for the backend, so each can be built and released on its own. The frontend is built in stages: install the dependencies, build the app, then copy only the parts needed to run it.',
      snippets: [
        {
          title: 'The frontend image, built in stages',
          language: 'dockerfile',
          code: `FROM node:18-alpine AS base
RUN corepack enable
WORKDIR /app

# Install dependencies
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Build the app
FROM deps AS builder
COPY . .
RUN pnpm build

# Keep only what is needed to run it
FROM base AS runner
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["pnpm", "start"]`,
        },
        {
          title: 'The backend image',
          language: 'dockerfile',
          code: `FROM node:20
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install

COPY tsconfig.server.json ./
COPY src ./src

# Turn TypeScript into JavaScript that Node.js can run
RUN pnpm exec tsc -p tsconfig.server.json

EXPOSE 8080
CMD ["node", "dist/app/server/index.js"]`,
        },
      ],
      result:
        'The dependencies are installed before the code is copied, so Docker can reuse that step when only the code has changed.',
    },
    {
      title: 'Prepare a place in the cloud',
      body: 'Before anything could be deployed, Google Cloud needed some setup. We created a project, added a billing account, and turned on the services we needed: Cloud Run to run the containers, Artifact Registry to store the images, and IAM to manage who may do what. We chose the Jakarta region, asia-southeast2. New accounts usually come with free credit, so we also had to be careful with services that can use it up, such as Cloud SQL.',
    },
    {
      title: 'Give the pipeline its own keys',
      body: 'To deploy on its own, the pipeline has to log in to Google Cloud, reach the database, and talk to Sentry. For that, we created a service account, which is an account for a program instead of a person. Its key and the other passwords are stored in GitHub Secrets. The workflow only mentions them by name, and GitHub fills in the values while it runs.',
      images: [
        {
          src: '/images/projects/stories/devops-secrets.webp',
          alt: 'List of repository secret names in GitHub, such as DB_HOST, GCP_SA_KEY, and SENTRY_AUTH_TOKEN, with their values hidden',
          caption:
            'The secrets used by the workflow. GitHub shows the names, but never the values.',
          width: 1035,
          height: 743,
        },
      ],
    },
    {
      title: 'Ship it to the cloud',
      body: 'If both checking jobs pass, the third job begins. It builds each image, labels it with the ID of the commit it came from, pushes it to Google’s image registry, and asks Cloud Run to start it. Cloud Run suits a small project well, because it can scale down to zero when nobody is visiting. Changes on the main branch go to production, while pull requests go to a separate copy of the app whose name ends in “-dev”.',
      snippets: [
        {
          title: 'Deploy only after the checks pass',
          language: 'yaml',
          code: `deploy:
  needs: [code-checks, test]
  if: success()
  env:
    SUFFIX: \${{ github.ref_name == 'main' && '' || '-dev' }}`,
        },
      ],
      images: [
        {
          src: '/images/projects/stories/devops-images.png',
          alt: 'Google Artifact Registry page listing many versions of the todo-app image, each tagged with a commit ID',
          caption:
            'Every release leaves an image behind. The long tag is the commit ID, so each image can be traced back to its exact code.',
          width: 1630,
          height: 728,
        },
      ],
    },
    {
      title: 'Introduce the frontend to the backend',
      body: 'This is where things stopped being smooth. Once the backend was online, the browser refused to let the frontend talk to it. The reason was CORS, a browser rule: a server has to say which websites may call it, and ours had not named the right ones. We fixed it by listing the addresses of our own apps in the backend.',
      images: [
        {
          src: '/images/projects/stories/devops-cors.png',
          alt: 'Browser console showing requests to the backend blocked by CORS policy',
          caption: 'The error we saw while testing: “blocked by CORS policy”.',
          width: 612,
          height: 312,
        },
      ],
      snippets: [
        {
          title: 'Telling the backend who may call it',
          language: 'ts',
          code: `app.use(
  cors({
    origin: [
      "https://todo-app-dev-381607765507.asia-southeast2.run.app",
      "https://todo-app-381607765507.asia-southeast2.run.app",
      "http://localhost:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);`,
        },
      ],
    },
    {
      title: 'Put the deployment in the right order',
      body: 'Another problem was quieter. After a deployment, the addresses used in production did not follow our latest changes. In Next.js, a public setting such as the backend address is written into the app when it is built, so changing it later has no effect. In the final workflow, the backend goes first. Once it is running, Cloud Run gives back its address, and that address is passed into the frontend build.',
      snippets: [
        {
          title: 'Backend first, then a frontend that knows its address',
          language: 'yaml',
          code: `- name: Deploy Backend to Cloud Run
  id: deploy-backend
  run: |
    BACKEND_URL=$(gcloud run deploy todo-backend \\
      --image $BACKEND_IMAGE \\
      --format='value(status.url)')
    echo "backend_url=$BACKEND_URL" >> $GITHUB_OUTPUT

- name: Build Frontend Docker Image
  run: |
    docker build \\
      --build-arg NEXT_PUBLIC_API_URL=\${{ steps.deploy-backend.outputs.backend_url }} \\
      -t $FRONTEND_IMAGE .`,
        },
      ],
      result:
        'Nobody has to copy an address by hand anymore. (The image names are shortened here.)',
    },
    {
      title: 'Look for weak spots in the images',
      body: 'An image contains more than our own code. It also carries an operating system and many packages written by other people, and any of them can have a known security problem. Google Artifact Registry can scan an image and compare its contents with a public list of those problems, called CVEs.',
      images: [
        {
          src: '/images/projects/stories/devops-scan.webp',
          alt: 'Vulnerability scan of one Docker image with four findings, all with a fix available',
          caption: 'The scan result for one of our frontend images.',
          width: 1630,
          height: 734,
        },
      ],
      result:
        'This image had four known problems, including one of high severity in a package called cross-spawn. All four had a fix available. The scan only reports them, so it did not stop a release.',
    },
    {
      title: 'Hear about errors from Sentry',
      body: 'Once an app is online, its errors happen on someone else’s screen. Sentry collects them in one place. Its setup wizard created most of the configuration for Next.js, and we added Sentry to the Express server as well. The pipeline also registers every deployment as a release, named after its commit, so an error can be connected to the version that caused it.',
      snippets: [
        {
          title: 'Registering a release from the pipeline',
          language: 'yaml',
          code: `- name: Upload sourcemaps to Sentry (Backend)
  env:
    SENTRY_AUTH_TOKEN: \${{ secrets.SENTRY_AUTH_TOKEN }}
  run: |
    npx sentry-cli releases new \${{ github.sha }}
    npx sentry-cli releases files \${{ github.sha }} upload-sourcemaps dist \\
      --url-prefix "~/dist" --rewrite
    npx sentry-cli releases finalize \${{ github.sha }}`,
        },
      ],
      images: [
        {
          src: '/images/projects/stories/devops-sentry.png',
          alt: 'Sentry dashboard showing 85.52 percent crash free sessions, 74 releases, and 905 sessions over 14 days',
          caption:
            'In these 14 days of development, Sentry recorded 74 releases and 905 sessions, 85.52% of them without a crash.',
          width: 1165,
          height: 560,
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'Keep the app simple on purpose',
      body: 'A bigger app would have been more fun to show, but it would also have taken time away from the pipeline. A to-do list still has a frontend, a backend, and a database, which is enough to run into real deployment problems.',
    },
    {
      title: 'Move from Jest to Vitest',
      body: 'We started with Jest, but our setup kept getting stuck in an endless loop. Instead of fighting it, we switched to Vitest, which worked without trouble. The tests are only useful if the pipeline can finish running them.',
    },
    {
      title: 'Separate the frontend and the backend',
      body: 'Each one has its own image and its own Cloud Run service. It meant dealing with CORS and the order of deployment, but the two can be built, started, and scaled independently.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/devops-cloud-run.png',
      alt: 'List of Cloud Run services, including todo-app, todo-app-dev, todo-backend, and todo-backend-dev',
      caption:
        'Our services on Cloud Run. The frontend and the backend each have a production version and a “-dev” version.',
      width: 960,
      height: 330,
    },
    {
      src: '/images/projects/stories/devops-metrics.png',
      alt: 'Cloud Run metrics for the backend with an error about a missing production build, request count, and request latency charts',
      caption:
        'The backend page in Cloud Run while we were still fixing the deployment. Cloud Run counts the requests and response times, and lists repeated errors at the top.',
      width: 1545,
      height: 575,
    },
  ],
  takeaways: [
    'Deployment is easy to treat as the last step, but it is something to practice from the start. Many of our commits in June were small workflow changes with names like “test: workflow test”, because the only way to know whether a pipeline works is to run it.',
    'I also learned that automation is only as good as what you ask it to check. Our pipeline ran on every change, but it had just two unit tests, both for the task list. A green check mark meant that those two things worked, not that the whole app did.',
    'The online version is no longer running, so I took the main screenshot on my own computer with sample tasks. The code and the full workflow are still on GitHub.',
  ],
  nextSteps: [
    'Add tests for the backend, and a quick check of the live app after each deployment.',
    'Save completed tasks to the database. At the moment, ticking a task only changes it in the browser.',
    'Turn on source maps for the backend build, so Sentry can point to the original TypeScript line.',
    'Stop a release automatically when the scanner finds a serious security problem.',
    'Replace the long-lived Google Cloud key with short-lived access through Workload Identity Federation.',
  ],
};
