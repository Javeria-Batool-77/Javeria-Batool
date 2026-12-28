import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Common inbound variations people type or that get linked from resumes.
      { source: '/project', destination: '/projects', permanent: true },
      { source: '/work', destination: '/projects', permanent: true },
    ];
  },

};

export default nextConfig;
