import type { ProjectStory } from '@/data/project-stories';

const wordsPerMinute = 200;

export function countReadingMinutes(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/** Estimates the reading time from the story text, captions, and code. */
export function getReadingMinutes(story: ProjectStory) {
  const text = [
    story.intro,
    ...story.overview,
    story.studied?.title,
    story.studied?.description,
    ...(story.studied?.topics ?? []).flatMap(({ title, body, usedFor }) => [
      title,
      body,
      usedFor,
    ]),
    story.background?.title,
    ...(story.background?.paragraphs ?? []),
    story.requestFlow?.description,
    ...(story.requestFlow?.steps ?? []).flatMap(({ title, body }) => [
      title,
      body,
    ]),
    story.concepts?.description,
    ...(story.concepts?.topics ?? []).flatMap(
      ({ title, body, image, terms, note }) => [
        title,
        body,
        image.caption,
        ...terms.flatMap(({ term, meaning }) => [term, meaning]),
        note,
      ]
    ),
    ...story.process.flatMap(({ title, body, images, result, snippets }) => [
      title,
      body,
      ...(images ?? []).map(({ caption }) => caption),
      result,
      ...(snippets ?? []).map(({ code }) => code),
    ]),
    ...story.decisions.flatMap(({ title, body }) => [title, body]),
    ...story.gallery.map(({ caption }) => caption),
    ...story.takeaways,
    ...story.nextSteps,
    story.sources?.description,
    ...(story.sources?.groups ?? []).flatMap(({ items }) =>
      items.flatMap(({ title, credit, note }) => [title, credit, note])
    ),
  ]
    .filter(Boolean)
    .join(' ');

  return countReadingMinutes(text);
}
