import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cognitive-ui-game",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
