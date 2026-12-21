import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: fileURLToPath(new URL("../..", import.meta.url)),
  },
  images: {
    remotePatterns: [
      {
        hostname: "s2.coinmarketcap.com",
        protocol: "https",
      },
    ],
  },
};

export default nextConfig;
