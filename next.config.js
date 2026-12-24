/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { dirs: ['src'] },
  reactStrictMode: true,
};

module.exports = nextConfig;
