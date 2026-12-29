import type { MetadataRoute } from "next";

const BASE_URL = process.env.BASE_URL || "https://note-keeper-nextjs.vercel.app/";

if (!BASE_URL) {
  throw new Error("BASE_URL is missing in environment variables");
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/workspace"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}