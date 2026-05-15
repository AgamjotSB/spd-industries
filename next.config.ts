import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: "export",
  images: {
    unoptimized: true, //cloudflare doesn't support Nextjs image optimization API
  },
};

export default nextConfig;
