import path from "node:path"
import { fileURLToPath } from "node:url"

const frontendDir = path.dirname(fileURLToPath(import.meta.url))
// npm workspaces hoist deps to the repo root; Turbopack must resolve from there
const monorepoRoot = path.join(frontendDir, "..")

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: monorepoRoot,
  turbopack: {
    root: monorepoRoot,
  },
}

export default nextConfig
