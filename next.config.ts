import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The home page is a static page in public/home (built with the taste-skill kit);
  // the other pages (pricing, about, contact, policy) stay Next.js pages.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
