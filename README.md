# Ratna Amalia Azzahra — Portfolio

Personal portfolio of Ratna Amalia Azzahra, built with Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion.

Website: https://amaliaratna.vercel.app

## Development

Use Node.js 20 and pnpm 10.11.0 (as specified in `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Development artifacts use `.next-dev/`, while production builds use `.next/`, so the two processes do not overwrite each other’s cache.

## Checks

```sh
pnpm lint:strict
pnpm typecheck
pnpm format:check
pnpm build
```

The pages are prerendered at build time. One API route, `/api/projects/<slug>/stats/`, runs on the server for views and likes, so the website needs a host that runs Next.js, such as Vercel. The postbuild step writes the sitemap and robots.txt into `public/`.

To preview the production build locally:

```sh
pnpm next start
```

## Views and likes

Each Behind the Project page and blog note counts one view per browser session and one like per browser. The browser stores a random visitor ID, and no personal information is collected.

The live counts need an Upstash Redis store connected to the Vercel project, which supplies `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Redeploy after connecting it. Without the store, the views and like button stay hidden. Local development counts in memory and resets when the server restarts.

## Maintaining the portfolio

- Profile and introduction: `src/components/Home.tsx` and `About.tsx`
- Work experience data: `src/data/experiences.ts`
- Work experience layout: `src/components/Experience.tsx`
- Project cards and tabs: `src/components/Project.tsx`
- Personal and internship project metadata: `src/data/projects.ts`
- Behind the Project content and screenshots: `src/data/project-stories.ts`
- Project story page layout: `src/app/projects/[slug]/page.tsx`
- Site metadata and URL: `src/constant/config.ts`
- Sitemap URL: `next-sitemap.config.js`

The Personal tab includes Antara Halaman (private GitHub repository and live demo) and SEA Catering (public repository and live demo), with screenshots of both websites. Contributor projects currently show descriptions and screenshots without destination links. The Internship tab includes the Satoria Career Website, with its internship role, period, tech stack, and supplied homepage screenshot. Link directly to this tab with `/projects/#internship`.

The site uses a dark palette, a local Inter font, a custom RA favicon, and a shared star background. Update `src/styles/globals.css` for the color tokens and `public/favicon/icon.svg` for the favicon.

Each personal project has a prerendered **Behind the Project** page at `/projects/<slug>/`. Add matching entries to the project metadata and story data when adding another personal project. Store screenshots under `public/images/projects/stories/` with their actual dimensions and a caption.

## Blog

Notes are Markdown files in `content/blog/`. The file name becomes the address: `content/blog/my-first-note.md` opens at `/blog/my-first-note/`. Use lowercase letters, numbers, and hyphens.

1. Copy `content/blog/_template.md` and rename it.
2. Fill in `title`, `date`, `category`, and `summary`. The category must be Learning, Thoughts, Tips, Life, or Activities. Add up to three `tags`, such as `[Power BI, HTML]`. The build stops with a clear message if a required field is missing or a tag is not valid.
3. Put images in `public/images/blog/`. For an image on the right side of the card, add its path as `cover`, such as `/images/blog/photo.jpg`. A portrait image, about twice as tall as it is wide, works best.
4. Keep `draft: true` while writing. Drafts appear only in local development. Remove the line to publish with the next deployment.

Edit the blog title, description, and categories in `src/constant/blog.ts`.

## Previous Substack blog

This page is currently turned off. Its code is kept in `src/app/_blog-substack/`, a private folder that Next.js does not publish. To turn it back on, move the new blog out of `src/app/blog/` first, then rename the folder to `src/app/blog/`. The notes below describe the page when it is active.

Writing and editing happen in Substack; the portfolio displays a title, date, excerpt, and optional cover image, linking to each original article. There is no email signup form.

The default publication is `https://marionettevsky.substack.com`, configured in `src/constant/notes.ts`. No environment variable is needed for this publication. An empty feed shows an intentional empty state.

To change the publication:

1. Optionally override `SUBSTACK_PUBLICATION_URL` to the publication root URL (such as `https://your-publication.substack.com`) in `.env.local` and in the Vercel project environment. A Substack profile URL is not the publication URL.
2. Restart the local development server or create a new production deployment.
3. The server reads `/feed` at build time and displays up to 12 recent posts. New posts and edits appear after another build/deployment; automatic scheduled synchronization is not configured.

### Blog categories

The archive has **All**, **Personal Notes**, **Movie Review**, and **Books Review** tabs. Posts without categories in the RSS feed appear under Personal Notes. Categories supplied by the feed become extra tabs automatically; common singular/plural review tags are normalized.

The current Substack feed does not include category tags. If a post's tags are missing from RSS, assign its category in `src/constant/note-categories.ts` using the last part of its article URL:

```ts
export const noteCategoryOverrides: Record<string, string[]> = {
  'my-movie-review': ['Movie Review'],
  'my-book-review': ['Books Review'],
};
```

Add new default categories to `noteCategories` in the same file, or use a new category in an override. A post may appear in multiple categories. Publish another build/deployment to update the categories on the live website. Empty categories stay visible with a friendly message.

The feed reader uses a timeout and a fallback state when Substack cannot be reached, with a direct publication link when available. It renders plain-text excerpts and does not embed feed HTML. Customize the page introduction in `src/constant/notes.ts`, the RSS mapping in `src/lib/substack.ts`, and the layout in `src/app/_blog-substack/page.tsx`.
