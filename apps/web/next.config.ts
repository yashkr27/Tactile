import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: [
    '@tactile/admin',
    '@tactile/client',
    '@tactile/contracts',
    '@tactile/rendering',
    '@tactile/tokens',
    '@tactile/ui',
  ],
};

export default nextConfig;
