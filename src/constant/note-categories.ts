export const noteCategories = [
  'Personal Notes',
  'Movie Review',
  'Books Review',
];

// Use a post's URL slug if its Substack tags are not included in the RSS feed.
// Example: 'my-movie-review': ['Movie Review']
export const noteCategoryOverrides: Record<string, string[]> = {};

export function categoriesForNote(url: string, tags: string[] = []) {
  const slug = new URL(url).pathname.split('/').filter(Boolean).pop() || '';
  const labels = (noteCategoryOverrides[slug] ?? tags)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => {
      const key = tag.toLowerCase().replace(/[-_]+/g, ' ');
      if (['movie review', 'movie reviews'].includes(key))
        return 'Movie Review';
      if (
        [
          'book review',
          'books review',
          'book reviews',
          'books reviews',
        ].includes(key)
      )
        return 'Books Review';
      if (['personal', 'personal notes'].includes(key)) return 'Personal Notes';
      return tag.toLowerCase() === 'all' ? 'Personal Notes' : tag;
    });
  return labels.length ? [...new Set(labels)] : ['Personal Notes'];
}
