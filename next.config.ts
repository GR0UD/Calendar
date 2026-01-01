import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  sassOptions: {
    includePaths: [path.join(process.cwd(), "src/styles")],
  },
  turbopack: {
    resolveAlias: {
      "@": path.join(process.cwd(), "src"),
    },
  },
};

export default nextConfig;
