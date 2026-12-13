import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` produces a plain HTML site in /out that can be hosted anywhere.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // photos are pre-optimised by scripts/optimize-images.mjs
  reactStrictMode: true,
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
};
export default nextConfig;
