import type { WPPage, WPPost, WPSiteInfo } from "@/types/wordpress";

const WP_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL || "https://segguinee.com";
const API_BASE = `${WP_URL}/wp-json/wp/v2`;

async function wpFetch<T>(path: string, revalidate = 3600): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${path}`);
  }

  return res.json() as Promise<T>;
}

export function decodeHtml(html: string): string {
  return html
    .replace(/&#038;/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]*>/g, "");
}

export async function getSiteInfo(): Promise<WPSiteInfo> {
  const res = await fetch(`${WP_URL}/wp-json/`, { next: { revalidate: 86400 } });
  return res.json() as Promise<WPSiteInfo>;
}

export async function getPages(): Promise<WPPage[]> {
  return wpFetch<WPPage[]>("/pages?per_page=100&_embed");
}

export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  const pages = await wpFetch<WPPage[]>(`/pages?slug=${encodeURIComponent(slug)}&_embed`);
  return pages[0] ?? null;
}

export async function getPosts(limit = 100): Promise<WPPost[]> {
  return wpFetch<WPPost[]>(`/posts?per_page=${limit}&_embed`);
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>(`/posts?slug=${encodeURIComponent(slug)}&_embed`);
  return posts[0] ?? null;
}

export function getFeaturedImage(post: WPPost): string | undefined {
  return post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export async function getAllSlugs(): Promise<{ slug: string; type: "page" | "post" }[]> {
  const [pages, posts] = await Promise.all([getPages(), getPosts()]);
  const pageSlugs = pages
    .filter((p) => p.slug !== "accueil")
    .map((p) => ({ slug: p.slug, type: "page" as const }));
  const postSlugs = posts.map((p) => ({ slug: p.slug, type: "post" as const }));
  return [...pageSlugs, ...postSlugs];
}

export { WP_URL, API_BASE };
