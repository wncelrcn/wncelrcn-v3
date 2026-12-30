import type { NextConfig } from "next";
import path from "node:path";

const distDir = process.env.VERIFY_DIST_DIR ?? ".next";

const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  distDir,
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
