//@ts-check

const { join } = require('path');

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  // Vercel and the AWS workflow read the build from here. `next dev` keeps its
  // own output next to the app.
  distDir:
    process.env.NODE_ENV === 'production'
      ? '../../dist/apps/swinburne-dev/.next'
      : '.next',
  // The app imports TypeScript source from libs/, so trace and resolve from the
  // workspace root.
  outputFileTracingRoot: join(__dirname, '../../'),
  // Don't let `next dev` write an AGENTS.md into the app.
  agentRules: false,
  experimental: { agentUpgrade: false },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
  // Same behaviour as proxy.conf.json, which only ever applied to `nx serve`.
  async rewrites() {
    return process.env.NODE_ENV === 'production'
      ? []
      : [
          {
            source: '/nestapi/:path*',
            destination: 'http://localhost:3000/nestapi/:path*',
          },
        ];
  },
};

module.exports = nextConfig;
