import type { MetadataRoute } from "next";

const BASE_URL = process.env.BASE_URL || "https://note-keeper-nextjs.vercel.app/";

if (!BASE_URL) {
    throw new Error("BASE_URL is missing in environment variables");
}

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: BASE_URL!,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/terms-and-conditions`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.4,
        },
    ];
}