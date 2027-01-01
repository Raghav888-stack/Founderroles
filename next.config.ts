import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/mentors", destination: "/mentorship", permanent: false },
      { source: "/community", destination: "/#community", permanent: false },
    ];
  },
};

export default nextConfig;
