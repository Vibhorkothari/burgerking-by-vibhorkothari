import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  /** Monorepo: lockfile may exist at repo root — pin Turbopack to this app. */
  turbopack: {
    root: clientRoot,
  },
};

export default nextConfig;
