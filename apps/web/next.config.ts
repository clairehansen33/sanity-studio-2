import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    root: '../../', // path from apps/web to your monorepo root
  },
};

export default nextConfig;
