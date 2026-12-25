import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async redirects() {
    return [{ source: "/", destination: "/sv", permanent: false }];
  },
};

export default nextConfig;
