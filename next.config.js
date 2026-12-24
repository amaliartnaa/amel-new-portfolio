/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { dirs: ['src'] },
  reactStrictMode: true,
  experimental: {
    // The blog APIs check which posts exist, so they need the Markdown files.
    outputFileTracingIncludes: {
      '/api/blog/[slug]/stats': ['./content/blog/**/*'],
      '/api/blog/views': ['./content/blog/**/*'],
    },
  },
};

module.exports = nextConfig;
