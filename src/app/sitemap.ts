import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://k32clinic.ru";
  const lastModified = new Date();

  const routes = [
    // Основные страницы
    "",
    "/about-us",
    "/services",
    "/price",
    "/blog",
    "/contact",

    // Услуги
    "/services/therapy",
    "/services/orthopedics",
    "/services/whitening",
    "/services/implantation",
    "/services/orthodontics",
    "/services/planmeca",
    "/services/surgery",
    "/services/endodontics",
    "/services/hygiene",

    // Статьи блога
    "/blog/checkups",
    "/blog/smile",
    "/blog/braces-vs-aligners",
    "/blog/dental-implants",
    "/blog/brush-selection",
    "/blog/after-extraction",
    "/blog/after-implantation",
    "/blog/after-whitening",
    "/blog/after-prosthetics",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/price" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.8 : 0.7,
  }));
}