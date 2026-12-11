import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_INFO.url;
  const now = new Date();

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${base}/images/space-1.jpg`, `${base}/images/logo.png`],
    },
    {
      url: `${base}/menu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        `${base}/images/dish-4.jpg`,
        `${base}/images/dish-6.jpg`,
        `${base}/images/cocktail-1.jpg`,
      ],
    },
    {
      url: `${base}/reservations`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${base}/images/space-7.jpg`],
    },
    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${base}/images/space-3.jpg`, `${base}/images/space-5.jpg`],
    },
    {
      url: `${base}/gallery`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${base}/images/space-8.jpg`, `${base}/images/space-2.jpg`],
    },
    {
      url: `${base}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
