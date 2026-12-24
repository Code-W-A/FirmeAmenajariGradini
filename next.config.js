/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // To save requests, Turbopack repeats shared code in several files. With the
    // default values every page here loads about 35 KB more script.
    turbopackChunking: { requestCost: 1000, minChunkSize: 10000 },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

module.exports = nextConfig;
