import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/leetcode/:path*',
        destination: 'https://leetcode.com/:path*',
      },
    ];
  },

  async redirects() {
    return [
      // Common inbound variations people type or that get linked from resumes.
      { source: '/project', destination: '/projects', permanent: true },
      { source: '/work', destination: '/projects', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // The /leetcode proxy serves third-party HTML under our domain — keep it out
        // of the index so it cannot be treated as duplicate content.
        source: '/leetcode/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
