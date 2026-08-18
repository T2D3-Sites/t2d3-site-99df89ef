import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Keep file tracing scoped to this project (it lives inside a monorepo during
// the build, but ships as a standalone repo).
const root = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: root,
  images: {
    // Plain <img> is used for external brand assets; keep this permissive in
    // case any component adopts next/image later.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
