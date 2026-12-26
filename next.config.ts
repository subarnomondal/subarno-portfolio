import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    // Some versions still use experimental.turbopack
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
