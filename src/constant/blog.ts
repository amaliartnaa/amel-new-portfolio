export const blogConfig = {
  title: "Amel's Notes",
  description:
    'Things I am learning, small tips, activities I join, and life in between.',
  /** Shown under the description on the notes page. */
  disclaimer:
    "I'm not here to teach, and these are not tutorials. I just get excited when I learn something new, and I like to write it down.",
};

export const blogCategories = [
  'Learning',
  'Thoughts',
  'Tips',
  'Life',
  'Activities',
] as const;

export type BlogCategory = (typeof blogCategories)[number];
