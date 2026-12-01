import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@cognicwium/graph-viz", "@cognicwium/shared-types"],
};

export default nextConfig;
