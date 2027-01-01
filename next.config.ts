import type { NextConfig } from 'next';

const staticPages = process.env.GITHUB_PAGES_BUILD === '1';

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,

  pageExtensions: staticPages ? ['tsx', 'ts', 'jsx', 'js'] : ['server.ts', 'tsx', 'ts', 'jsx', 'js'],

  ...(staticPages
    ? {
        output: 'export',
        basePath: '/Portfolio',
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {
        async redirects() {
          return [
            ...[
              'about',
              'projects',
              'services',
              'experience',
              'lab',
              'contact',
              'resume',
              'links',
            ].map((page) => ({
              source: `/${page}`,
              destination: `/en/${page}`,
              permanent: true,
            })),
            {
              source: '/projects/:slug',
              destination: '/en/projects/:slug',
              permanent: true,
            },
          ];
        },

        async headers() {
          return [
            {
              source: '/:path*',
              headers: [
                {
                  key: 'X-Content-Type-Options',
                  value: 'nosniff',
                },
                {
                  key: 'Referrer-Policy',
                  value: 'strict-origin-when-cross-origin',
                },
                {
                  key: 'X-Frame-Options',
                  value: 'DENY',
                },
                {
                  key: 'Permissions-Policy',
                  value: 'camera=(), microphone=(), geolocation=()',
                },
              ],
            },
          ];
        },
      }),
};

export default config;
