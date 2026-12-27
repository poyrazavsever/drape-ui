import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [{ hostname: "picsum.photos" }, { hostname: "i.pravatar.cc" }],
  },
};

export default nextConfig;
