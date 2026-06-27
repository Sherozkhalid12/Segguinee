#!/usr/bin/env node

/**
 * WordPress → Next.js content extractor
 *
 * Usage:
 *   node scripts/extract-wordpress.mjs
 *   node scripts/extract-wordpress.mjs https://example.com
 *
 * Fetches all pages and posts from a WordPress REST API
 * and saves them as JSON in the content/ directory.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const WP_URL = process.argv[2] || process.env.NEXT_PUBLIC_WORDPRESS_URL || "https://segguinee.com";
const API_BASE = `${WP_URL}/wp-json/wp/v2`;
const OUTPUT_DIR = join(process.cwd(), "content");

async function fetchAll(endpoint) {
  const items = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const res = await fetch(`${API_BASE}${endpoint}?per_page=100&page=${page}&_embed`);
    if (!res.ok) {
      throw new Error(`Failed to fetch ${endpoint} page ${page}: ${res.status}`);
    }

    totalPages = Number(res.headers.get("X-WP-TotalPages") || 1);
    const data = await res.json();
    items.push(...data);
    page++;
  }

  return items;
}

async function main() {
  console.log(`Extracting content from ${WP_URL}...`);

  const [siteInfo, pages, posts] = await Promise.all([
    fetch(`${WP_URL}/wp-json/`).then((r) => r.json()),
    fetchAll("/pages"),
    fetchAll("/posts"),
  ]);

  await mkdir(OUTPUT_DIR, { recursive: true });
  await mkdir(join(OUTPUT_DIR, "pages"), { recursive: true });
  await mkdir(join(OUTPUT_DIR, "posts"), { recursive: true });

  await writeFile(join(OUTPUT_DIR, "site.json"), JSON.stringify(siteInfo, null, 2));

  for (const page of pages) {
    const filePath = join(OUTPUT_DIR, "pages", `${page.slug}.json`);
    await writeFile(filePath, JSON.stringify(page, null, 2));
    console.log(`  Page: ${page.slug}`);
  }

  for (const post of posts) {
    const filePath = join(OUTPUT_DIR, "posts", `${post.slug}.json`);
    await writeFile(filePath, JSON.stringify(post, null, 2));
    console.log(`  Post: ${post.slug}`);
  }

  const manifest = {
    extractedAt: new Date().toISOString(),
    source: WP_URL,
    pages: pages.map((p) => ({ id: p.id, slug: p.slug, title: p.title.rendered })),
    posts: posts.map((p) => ({ id: p.id, slug: p.slug, title: p.title.rendered, date: p.date })),
  };

  await writeFile(join(OUTPUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));

  console.log(`\nDone! Extracted ${pages.length} pages and ${posts.length} posts to content/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
