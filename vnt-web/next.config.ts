import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['devhost.com'],
  distDir: isProd ? '.next-prod' : '.next-dev',
};

export default nextConfig;
