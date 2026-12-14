import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  outputFileTracingRoot: path.join(process.cwd()),
  // Optional: lets a production build run alongside `next dev`, which owns `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next"
};

export default nextConfig;
