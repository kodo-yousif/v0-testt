import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  expireTime: 1860,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: (process.env.CACHED_STORAGE_BASE_URL || '')
          .replaceAll('https://', '')
          .replaceAll('http://', ''),
      },
      {
        protocol: 'https',
        hostname: (process.env.STORAGE_BASE_URL || '')
          .replaceAll('https://', '')
          .replaceAll('http://', ''),
      },
      {
        protocol: 'http',
        hostname: (process.env.CACHED_STORAGE_BASE_URL || '')
          .replaceAll('https://', '')
          .replaceAll('http://', ''),
      },
      {
        protocol: 'http',
        hostname: (process.env.STORAGE_BASE_URL || '')
          .replaceAll('https://', '')
          .replaceAll('http://', ''),
      },
      {
        protocol: 'https',
        hostname: '*.azurefd.net',
      },
      {
        protocol: 'http',
        hostname: '*.azurefd.net',
      },
    ],
  },
  // Note: standalone mode disabled for Azure Windows compatibility
  // output: 'standalone',
  experimental: {
    // wwwroot is a read-only mounted zip under WEBSITE_RUN_FROM_PACKAGE;
    // keep ISR revalidations in memory instead of writing .next/cache
    isrFlushToDisk: false,
  },
  reactStrictMode: true,
  trailingSlash: false,
  async headers() {
    return [
      {
        // Cache all responses at CDN (Front Door) for 30 minutes.
        // CDN-Cache-Control is honoured by Azure Front Door only — browsers
        // still see the existing no-store Cache-Control from Next.js.
        source: '/:path*',
        headers: [
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=1800, stale-while-revalidate=60',
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
