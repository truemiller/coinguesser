/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "s2.coinmarketcap.com",
        protocol: "https",
        pathname: "/static/img/coins/128x128/*.png",
      },
    ],
  },
};

export default nextConfig;
