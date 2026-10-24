/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { dirs: ['src'] },
  reactStrictMode: true,
};

module.exports = nextConfig;
