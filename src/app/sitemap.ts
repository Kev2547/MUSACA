import { MetadataRoute } from "next";
import { MOCK_POSTS, MOCK_PROJECTS } from "@/lib/data/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://musaca.org";

  const staticRoutes = ["", "/a-propos", "/actualites", "/projets", "/galerie", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const postRoutes = MOCK_POSTS.map((post) => ({
    url: `${baseUrl}/actualites/${post.slug}`,
    lastModified: new Date(post.published_at || post.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = MOCK_PROJECTS.map((proj) => ({
    url: `${baseUrl}/projets/${proj.slug}`,
    lastModified: new Date(proj.updated_at || proj.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes, ...projectRoutes];
}
