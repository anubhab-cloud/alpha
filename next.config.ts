import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.ROBOFIESTA_PREVIEW === "1" ? "build/preview" : ".next",
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
