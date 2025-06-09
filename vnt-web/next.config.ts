import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['devhost.com'],
  distDir: isProd ? '.next-prod' : '.next-dev',
  async rewrites() {
    return [
      {
        source: '/media/:path*',
        destination: `${process.env.STRAPI_BASE_URL}/media/:path*`,
      },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '55mb',
    },
  },
};

export default nextConfig;
