export const blogConfig = {
  title: "Amel's Notes",
  description:
    'Things I am learning, small tips, activities I join, and life in between.',
};

export const blogCategories = [
  'Learning',
  'Thoughts',
  'Tips',
  'Life',
  'Activities',
] as const;

export type BlogCategory = (typeof blogCategories)[number];
