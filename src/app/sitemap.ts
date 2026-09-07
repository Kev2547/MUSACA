import { MetadataRoute } from "next";
import { MOCK_POSTS, MOCK_PROJECTS } from "@/lib/data/mock-data";
import { supabase } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://musaca.org";

  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "daily" as const },
    { route: "/a-propos", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/actions", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/actualites", priority: 0.9, changeFrequency: "daily" as const },
    { route: "/projets", priority: 0.8, changeFrequency: "weekly" as const },
    { route: "/galerie", priority: 0.7, changeFrequency: "weekly" as const },
    { route: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ].map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  let posts = MOCK_POSTS;
  let projects = MOCK_PROJECTS;

  try {
    const [postsRes, projectsRes] = await Promise.all([
      supabase
        .from("posts")
        .select("slug, updated_at, created_at, published_at")
        .eq("status", "published"),
      supabase.from("projects").select("slug, updated_at, created_at"),
    ]);

    if (postsRes.data && postsRes.data.length > 0) {
      posts = postsRes.data as any;
    }
    if (projectsRes.data && projectsRes.data.length > 0) {
      projects = projectsRes.data as any;
    }
  } catch {
    // Keep mock data fallback
  }

  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/actualites/${post.slug}`,
    lastModified: new Date(post.published_at || post.updated_at || post.created_at || Date.now()),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const projectRoutes = projects.map((proj) => ({
    url: `${baseUrl}/projets/${proj.slug}`,
    lastModified: new Date(proj.updated_at || proj.created_at || Date.now()),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes, ...projectRoutes];
}

