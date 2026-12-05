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
      // 1. Старые разделы записи, контактов и главной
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
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },

      // 2. Все старые страницы услуг -> на точные страницы нового сайта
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
        source: "/implants",
        destination: "/services/implantation",
        permanent: true,
      },
      {
        source: "/orthopedics",
        destination: "/services/orthopedics",
        permanent: true,
      },
      {
        source: "/ortodont",
        destination: "/services/orthodontics",
        permanent: true,
      },
      {
        source: "/ortodont/do1-2",
        destination: "/services/orthodontics",
        permanent: true,
      },
      {
        source: "/endodontics",
        destination: "/services/endodontics",
        permanent: true,
      },
      {
        source: "/whitening",
        destination: "/services/whitening",
        permanent: true,
      },
      {
        source: "/x-ray",
        destination: "/services/planmeca",
        permanent: true,
      },
      {
        source: "/paradantology",
        destination: "/services/hygiene",
        permanent: true,
      },

      // 3. Старые страницы врачей и о клинике -> на /about-us
      {
        source: "/:path(nashi-vrachi|specialist|elina|kirill)",
        destination: "/about-us",
        permanent: true,
      },

      // 4. Старые галереи улыбок -> на главную
      {
        source: "/:path(smile1|smile2|smile3)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/2017/08/13/smiles-gallery/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/2017/08/13/smiles-gallery__trashed/:slug*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
