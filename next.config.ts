import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.138"],
  transpilePackages: ["@typescript-eslint"],

  compress: true,
  generateEtags: true,

  sassOptions: {
    silenceDeprecations: ["import", "legacy-js-api"],
  },

  logging: {
    fetches: {
      fullUrl: false,
    },
  },

  experimental: {
    turbopackUseBuiltinSass: true,
  },

  async redirects() {
    return [
      {
        source: "/treatment",
        destination: "/services/therapy",
        permanent: true,
      },
      {
        source: "/surgery",
        destination: "/services/surgery",
        permanent: true,
      },
      {
        source: "/appointments",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
