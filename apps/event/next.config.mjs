/** @type {import('next').NextConfig} */

import path from "path";
import { fileURLToPath } from "url";
import { loadPublicEnv } from "../../next-env.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendRoot = path.join(__dirname, "..", "..");

const nextConfig = {
  env: loadPublicEnv(frontendRoot),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  turbopack: {
    root: frontendRoot,
  },
  transpilePackages: ["@workspace/ui"],
  images: {
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dhq62j2x0/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/drkujf6mv/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dqtomwc9u/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "yql40txm4p.ufs.sh",
        port: "",
        pathname: "/f/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
