import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Next.js app lives in a subdirectory of a repo whose root is a macOS
  // Xcode project, so pin the workspace root instead of letting Next infer it.
  turbopack: { root: path.resolve(__dirname) },
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
