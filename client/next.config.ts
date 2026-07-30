import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/become-instructor",
        destination: "/become-an-instructor",
        permanent: true,
      },
      {
        source: "/instructor",
        destination: "/become-an-instructor",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
