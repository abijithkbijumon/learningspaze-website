import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pricing is hidden for now. To bring it back, delete this redirect and put the links back in
  // Navbar.tsx, Footer.tsx and public/home/index.html.
  async redirects() {
    return [{ source: "/pricing", destination: "/", permanent: false }];
  },
  // The home and demo pages are static pages in public/home (built with the taste-skill kit);
  // the other pages (pricing, about, contact, policy) stay Next.js pages.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home/index.html" },
        { source: "/demo", destination: "/home/demo.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
