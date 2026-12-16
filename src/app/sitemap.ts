import type { MetadataRoute } from "next";
import { getAllPublishedPosts } from "@/lib/blog";

const SITE = "https://aisistemi.si";
const STATIC_LAST_MODIFIED = "2026-12-08";

const routes: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified: string;
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/en", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-02" },
  { path: "/ai-sistem-za-direktorja", priority: 0.9, changeFrequency: "monthly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/ai-kot-generator-prihrankov", priority: 0.8, changeFrequency: "monthly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/pregled-procesa", priority: 0.9, changeFrequency: "monthly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/ocena-procesa", priority: 0.9, changeFrequency: "monthly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: STATIC_LAST_MODIFIED },
  { path: "/ai-sistemi-os", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
  { path: "/o-nas", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-15" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = routes.map(
    ({ path, priority, changeFrequency, lastModified }) => ({
      url: `${SITE}${path}`,
      lastModified,
      changeFrequency,
      priority,
    }),
  );
  const blogEntries: MetadataRoute.Sitemap = getAllPublishedPosts().map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: post.dateModified || post.date,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
