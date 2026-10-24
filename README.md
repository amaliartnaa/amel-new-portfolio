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

The build exports the website to `out/`. The postbuild step writes the sitemap and robots.txt into that same directory. Deploy `out/` to a static host, or let Vercel detect the Next.js project.

To preview the export locally:

```sh
python3 -m http.server 3000 --directory out
```

## Maintaining the portfolio

- Profile and introduction: `src/components/Home.tsx` and `About.tsx`
- Work experience data: `src/data/experiences.ts`
- Work experience layout: `src/components/Experience.tsx`
- Project cards and tabs: `src/components/Project.tsx`
- Personal project metadata: `src/data/projects.ts`
- Behind the Project content and screenshots: `src/data/project-stories.ts`
- Project story page layout: `src/app/projects/[slug]/page.tsx`
- Site metadata and URL: `src/constant/config.ts`
- Sitemap URL: `next-sitemap.config.js`

The Personal tab includes Antara Halaman (private GitHub repository and live demo) and SEA Catering (public repository and live demo), with screenshots of both websites. Contributor projects currently show descriptions and screenshots without destination links. The blog route is a coming-soon page and is excluded from the sitemap and search indexing.

The site uses a dark palette, a local Inter font, a custom RA favicon, and a shared star background. Update `src/styles/globals.css` for the color tokens and `public/favicon/icon.svg` for the favicon.

Each personal project has a statically exported **Behind the Project** page at `/projects/<slug>/`. Add matching entries to the project metadata and story data when adding another personal project. Store screenshots under `public/images/projects/stories/` with their actual dimensions and a caption.
