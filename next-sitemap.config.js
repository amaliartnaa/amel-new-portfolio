/**
 * @type {import('next-sitemap').IConfig}
 * @see https://github.com/iamvishnusankar/next-sitemap#readme
 */
module.exports = {
  siteUrl: 'https://amaliaratna.vercel.app',
  generateRobotsTxt: true,
  outDir: 'out',
  exclude: ['/404', '/blog'],
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
};
