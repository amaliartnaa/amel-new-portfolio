import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaGithub } from 'react-icons/fa';

import { getReadingMinutes } from '@/lib/reading-time';

import { type StoryImage, projectStories } from '@/data/project-stories';
import { storyProjects } from '@/data/projects';

import CodeSnippet from '@/components/CodeSnippet';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  LikePrompt,
  PageStatsBar,
  PageStatsProvider,
} from '@/components/PageStats';
import PhotoStack from '@/components/PhotoStack';
import PrintedPhoto from '@/components/PrintedPhoto';
import StarField from '@/components/StarField';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { siteConfig } from '@/constant/config';

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return storyProjects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  const project = storyProjects.find((item) => item.slug === slug);
  const story = projectStories.find((item) => item.slug === slug);
  if (!project || !story) notFound();
  return { project, story };
}

function getImageSize(project: (typeof storyProjects)[number]) {
  return project.imageSize ?? { width: 1280, height: 900 };
}

/** Some apps cannot preview WebP, so shared links use the original PNG. */
function getShareImage(project: (typeof storyProjects)[number]) {
  return project.image.replace(/\.webp$/, '.png');
}

export function generateMetadata({ params }: PageProps): Metadata {
  const { project, story } = getProject(params.slug);
  const title = `${project.name} — Behind the Project`;
  const url = `${siteConfig.url}/projects/${project.slug}/`;
  return {
    title,
    description: story.intro,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: story.intro,
      url,
      type: 'article',
      images: [
        {
          url: getShareImage(project),
          ...getImageSize(project),
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: story.intro,
      images: [getShareImage(project)],
    },
  };
}

const defaultSections = [
  { id: 'overview', label: 'The idea' },
  { id: 'process', label: 'Building it' },
  { id: 'decisions', label: 'Key decisions' },
  { id: 'gallery', label: 'A closer look' },
  { id: 'learnings', label: 'Looking back' },
] as const;

function StepFigure({ image }: { image: StoryImage }) {
  return (
    <figure
      className={`mt-5 ${
        image.width < image.height ? 'max-w-sm' : 'max-w-2xl'
      }`}
    >
      <a
        href={image.src}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`Open full image: ${image.alt}`}
        className='block overflow-hidden rounded-xl border border-neutral-800 transition-colors hover:border-neutral-500'
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes='(min-width: 768px) 672px, 100vw'
          className='h-auto w-full'
        />
      </a>
      <figcaption className='mt-3 text-sm leading-7 text-neutral-500'>
        {image.caption}
      </figcaption>
    </figure>
  );
}

export default function ProjectStoryPage({ params }: PageProps) {
  const { project, story } = getProject(params.slug);
  const category = project.category ?? 'Personal';
  const labels: Partial<Record<string, string>> = story.sectionLabels ?? {};
  const sections = defaultSections.map(({ id, label }) => ({
    id,
    label: labels[id] ?? label,
  }));
  const galleryPrints = story.gallery.filter(({ print }) => print);
  const navigationSections = [
    sections[0],
    ...(story.studied ? [{ id: 'studied', label: 'What I studied' }] : []),
    ...(story.background ? [{ id: 'background', label: 'Background' }] : []),
    ...(story.requestFlow ? [{ id: 'backend-ai', label: 'Backend & AI' }] : []),
    ...(story.concepts ? [{ id: 'terms', label: 'Mining terms' }] : []),
    ...sections.slice(1),
    ...(story.sources ? [{ id: 'sources', label: 'Sources' }] : []),
  ];
  const nextProject = storyProjects.find((item) => item.slug !== project.slug);

  return (
    <PageStatsProvider key={project.slug} path={`projects/${project.slug}`}>
      <Navbar />
      <main className='relative overflow-hidden'>
        <StarField />
        <article className='relative mx-auto max-w-[1536px] px-5 pb-24 pt-32 sm:px-10 lg:px-24 lg:pt-40'>
          <Link
            href={`/projects/#${category.toLowerCase()}`}
            className='inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white'
          >
            <ArrowLeft size={16} aria-hidden='true' /> All{' '}
            {category.toLowerCase()} projects
          </Link>

          <header className='mt-10'>
            <p className='text-xs font-medium uppercase tracking-[0.2em] text-neutral-500'>
              {category} project · Behind the Project
            </p>
            <h1 className='mt-5 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl'>
              {project.name}
            </h1>
            <p className='mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400 sm:text-xl'>
              {story.intro}
            </p>
            <div className='mt-7 flex flex-wrap gap-2'>
              {(story.featuredTech ?? project.tech).map((tech) => (
                <Badge key={tech} variant='secondary'>
                  {tech}
                </Badge>
              ))}
            </div>
            <div className='mt-8 flex flex-wrap gap-3 empty:hidden'>
              {project.website && (
                <Button asChild>
                  <a
                    href={project.website}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Visit Website <ExternalLink size={16} aria-hidden='true' />
                  </a>
                </Button>
              )}
              {project.repository && (
                <Button asChild variant='outline'>
                  <a
                    href={project.repository}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaGithub aria-hidden='true' /> GitHub
                    {project.isPrivate ? ' (private)' : ''}
                  </a>
                </Button>
              )}
            </div>
            <PageStatsBar readingMinutes={getReadingMinutes(story)} />
          </header>

          <figure className='mt-12'>
            <div className='overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900'>
              <Image
                src={project.image}
                alt={project.imageAlt}
                {...getImageSize(project)}
                sizes='(min-width: 1536px) 1344px, 100vw'
                priority
                className='h-auto w-full'
              />
            </div>
            <figcaption className='mt-3 text-sm leading-relaxed text-neutral-500'>
              {project.imageCaption ?? `The live ${project.name} homepage.`}
            </figcaption>
          </figure>

          <dl className='mt-12 grid gap-6 border-y border-neutral-800 py-8 sm:grid-cols-3'>
            {[
              ['Context', story.context],
              ['Scope', story.scope],
              ['Focus', story.focus],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className='text-xs uppercase tracking-widest text-neutral-500'>
                  {label}
                </dt>
                <dd className='mt-2 text-sm text-neutral-200'>{value}</dd>
              </div>
            ))}
          </dl>

          <div className='mt-16 grid gap-12 lg:grid-cols-[140px_minmax(0,1fr)] lg:gap-12'>
            <aside className='h-fit lg:sticky lg:top-28'>
              <nav
                aria-label='On this project page'
                className='flex flex-wrap gap-x-5 gap-y-3 lg:flex-col'
              >
                {navigationSections.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className='text-sm text-neutral-400 transition-colors hover:text-white'
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className='min-w-0 space-y-20'>
              <section id='overview' className='scroll-mt-28'>
                <p className='text-xs uppercase tracking-widest text-neutral-500'>
                  01 · {sections[0].label}
                </p>
                <h2 className='mt-3 text-3xl font-semibold'>
                  {story.overviewTitle ?? 'What this project is about'}
                </h2>
                <div className='mt-6 max-w-4xl space-y-5 text-base leading-8 text-neutral-400'>
                  {story.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {story.studied && (
                <section id='studied' className='scroll-mt-28'>
                  <p className='text-xs uppercase tracking-widest text-neutral-500'>
                    From the course · What I studied
                  </p>
                  <h2 className='mt-3 text-3xl font-semibold'>
                    {story.studied.title}
                  </h2>
                  <p className='mt-6 max-w-4xl leading-8 text-neutral-400'>
                    {story.studied.description}
                  </p>
                  <ul className='mt-8 grid gap-4 md:grid-cols-2'>
                    {story.studied.topics.map((topic) => (
                      <li
                        key={topic.title}
                        className='flex flex-col rounded-2xl border border-neutral-800 bg-neutral-950 p-6'
                      >
                        <h3 className='text-base font-semibold'>
                          {topic.title}
                        </h3>
                        <p className='mb-5 mt-2 text-sm leading-7 text-neutral-400'>
                          {topic.body}
                        </p>
                        <p className='mt-auto border-t border-neutral-800 pt-4 text-sm leading-6 text-neutral-300'>
                          <span className='text-neutral-500'>
                            In this project:{' '}
                          </span>
                          {topic.usedFor}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {story.background && (
                <section id='background' className='scroll-mt-28'>
                  <p className='text-xs uppercase tracking-widest text-neutral-500'>
                    Background · From my thesis
                  </p>
                  <h2 className='mt-3 text-3xl font-semibold'>
                    {story.background.title}
                  </h2>
                  <div className='mt-6 max-w-4xl space-y-5 text-base leading-8 text-neutral-400'>
                    {story.background.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}

              {story.requestFlow && (
                <section
                  id='backend-ai'
                  className='scroll-mt-28 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8'
                >
                  <p className='text-xs uppercase tracking-widest text-neutral-500'>
                    Backend & AI · Request flow
                  </p>
                  <h2 className='mt-3 text-3xl font-semibold'>
                    {story.requestFlow.title}
                  </h2>
                  <p className='mt-5 max-w-4xl leading-8 text-neutral-400'>
                    {story.requestFlow.description}
                  </p>
                  <ol className='mt-8 space-y-4'>
                    {story.requestFlow.steps.map((step, index) => (
                      <li
                        key={step.title}
                        className='grid grid-cols-[28px_minmax(0,1fr)] gap-4 border-t border-neutral-800 pt-5'
                      >
                        <span className='pt-1 font-mono text-xs text-neutral-500'>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3 className='text-base font-semibold'>
                            {step.title}
                          </h3>
                          <p className='mt-2 max-w-4xl text-sm leading-7 text-neutral-400'>
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {story.concepts && (
                <section id='terms' className='scroll-mt-28'>
                  <p className='text-xs uppercase tracking-widest text-neutral-500'>
                    Mining basics · From the training
                  </p>
                  <h2 className='mt-3 text-3xl font-semibold'>
                    {story.concepts.title}
                  </h2>
                  <p className='mt-6 max-w-4xl leading-8 text-neutral-400'>
                    {story.concepts.description}
                  </p>
                  <div className='mt-10 space-y-14'>
                    {story.concepts.topics.map((topic) => (
                      <div key={topic.title}>
                        <h3 className='text-lg font-semibold'>{topic.title}</h3>
                        <p className='mt-3 max-w-4xl leading-8 text-neutral-400'>
                          {topic.body}
                        </p>
                        <StepFigure image={topic.image} />
                        <dl className='mt-6 grid max-w-4xl gap-x-10 gap-y-5 sm:grid-cols-2'>
                          {topic.terms.map(({ term, meaning }) => (
                            <div
                              key={term}
                              className='border-t border-neutral-800 pt-4'
                            >
                              <dt className='text-sm font-semibold text-neutral-200'>
                                {term}
                              </dt>
                              <dd className='mt-1 text-sm leading-7 text-neutral-400'>
                                {meaning}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        {topic.note && (
                          <p className='mt-6 max-w-4xl border-l-2 border-neutral-600 pl-4 text-sm leading-7 text-neutral-300'>
                            {topic.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section id='process' className='scroll-mt-28'>
                <p className='text-xs uppercase tracking-widest text-neutral-500'>
                  02 · {sections[1].label}
                </p>
                <h2 className='mt-3 text-3xl font-semibold'>
                  {story.processTitle ?? 'How I built it, step by step'}
                </h2>
                <ol className='mt-8 space-y-8 border-l border-neutral-800 pl-6'>
                  {story.process.map((step, index) => (
                    <li key={step.title} className='relative min-w-0'>
                      <span
                        className='absolute -left-[29px] top-2 h-2 w-2 rounded-full bg-neutral-500'
                        aria-hidden='true'
                      />
                      <p className='text-xs text-neutral-500'>
                        Step {String(index + 1).padStart(2, '0')}
                      </p>
                      <h3 className='mt-2 text-lg font-semibold'>
                        {step.title}
                      </h3>
                      <p className='mt-3 max-w-4xl whitespace-pre-line leading-8 text-neutral-400'>
                        {step.body}
                      </p>
                      {step.images?.some(({ print }) => print) && (
                        <div className='my-8 flex max-w-4xl flex-wrap items-center justify-center gap-8'>
                          {step.images
                            .filter(({ print }) => print)
                            .map((image) => (
                              <PrintedPhoto key={image.src} image={image} />
                            ))}
                        </div>
                      )}
                      <div
                        className={
                          step.imageGrid
                            ? 'grid max-w-5xl items-start gap-x-6 md:grid-cols-2'
                            : undefined
                        }
                      >
                        {step.images
                          ?.filter(({ print }) => !print)
                          .map((image) => (
                            <StepFigure key={image.src} image={image} />
                          ))}
                      </div>
                      {step.snippets?.map((snippet) => (
                        <CodeSnippet key={snippet.title} {...snippet} />
                      ))}
                      {step.result && (
                        <p className='mt-4 border-l-2 border-neutral-600 pl-4 text-sm leading-7 text-neutral-300'>
                          <span className='font-semibold text-white'>
                            Result:
                          </span>{' '}
                          {step.result}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </section>

              <section id='decisions' className='scroll-mt-28'>
                <p className='text-xs uppercase tracking-widest text-neutral-500'>
                  03 · {sections[2].label}
                </p>
                <h2 className='mt-3 text-3xl font-semibold'>
                  {story.decisionsTitle ?? 'The choices I made along the way'}
                </h2>
                <div className='mt-8 space-y-4'>
                  {story.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className='rounded-2xl border border-neutral-800 bg-neutral-950 p-6'
                    >
                      <h3 className='text-lg font-semibold'>
                        {decision.title}
                      </h3>
                      <p className='mt-3 max-w-4xl leading-8 text-neutral-400'>
                        {decision.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id='gallery' className='scroll-mt-28'>
                <p className='text-xs uppercase tracking-widest text-neutral-500'>
                  04 · {sections[3].label}
                </p>
                <h2 className='mt-3 text-3xl font-semibold'>
                  {story.galleryTitle ?? 'A look inside'}
                </h2>
                <div className='mt-8 space-y-10'>
                  {galleryPrints.length > 0 && (
                    <PhotoStack images={galleryPrints} />
                  )}
                  {story.gallery
                    .filter(({ print }) => !print)
                    .map((image) => (
                      <figure
                        key={image.src}
                        className={
                          image.width < image.height ? 'max-w-md' : undefined
                        }
                      >
                        <a
                          href={image.src}
                          target='_blank'
                          rel='noopener noreferrer'
                          aria-label={`Open full screenshot: ${image.alt}`}
                          className='block overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-colors hover:border-neutral-500'
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            sizes='(min-width: 1536px) 1156px, 100vw'
                            className='h-auto w-full'
                          />
                        </a>
                        <figcaption className='mt-4 text-sm leading-7 text-neutral-400'>
                          {image.caption}{' '}
                          <span className='text-neutral-500'>
                            Select the image to view it in full.
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </section>

              <section id='learnings' className='scroll-mt-28'>
                <p className='text-xs uppercase tracking-widest text-neutral-500'>
                  05 · Looking back
                </p>
                <h2 className='mt-3 text-3xl font-semibold'>
                  {story.takeawaysTitle ?? 'What I learned from building it'}
                </h2>
                <div className='mt-6 max-w-4xl space-y-5 leading-8 text-neutral-400'>
                  {story.takeaways.map((takeaway) => (
                    <p key={takeaway}>{takeaway}</p>
                  ))}
                </div>
                <div className='mt-8 rounded-2xl border border-neutral-800 p-6'>
                  <h3 className='text-lg font-semibold'>
                    {story.nextStepsTitle ?? 'What I would do next'}
                  </h3>
                  <ul className='mt-4 list-disc space-y-3 pl-5 leading-7 text-neutral-400'>
                    {story.nextSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {story.sources && (
                <section id='sources' className='scroll-mt-28'>
                  <p className='text-xs uppercase tracking-widest text-neutral-500'>
                    06 · Sources
                  </p>
                  <h2 className='mt-3 text-3xl font-semibold'>
                    {story.sources.title}
                  </h2>
                  <p className='mt-6 max-w-4xl leading-8 text-neutral-400'>
                    {story.sources.description}
                  </p>
                  {story.sources.groups.map((group) => (
                    <div key={group.title} className='mt-10 max-w-4xl'>
                      <h3 className='text-lg font-semibold'>{group.title}</h3>
                      <ul className='mt-4'>
                        {group.items.map((item) => (
                          <li
                            key={item.href}
                            className='border-t border-neutral-800 py-5'
                          >
                            <a
                              href={item.href}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='font-medium leading-7 text-neutral-200 underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-white hover:decoration-neutral-400'
                            >
                              {item.title}
                            </a>
                            <p className='mt-1 text-sm leading-7 text-neutral-500'>
                              {item.credit}
                            </p>
                            <p className='text-sm leading-7 text-neutral-400'>
                              {item.note}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </div>

          <LikePrompt message='If you enjoyed the story behind this project, you can leave a like.' />

          {nextProject && (
            <div className='mt-20 border-t border-neutral-800 pt-10'>
              <p className='text-xs uppercase tracking-widest text-neutral-500'>
                Another project, another story
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className='mt-4 inline-flex items-center gap-3 text-2xl font-semibold transition-colors hover:text-neutral-300'
              >
                {nextProject.name}
                <ArrowRight size={24} aria-hidden='true' />
              </Link>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </PageStatsProvider>
  );
}
