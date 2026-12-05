import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/content/blog";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/seo";

describe("public/sitemap.xml", () => {
  const xml = readFileSync(resolve(process.cwd(), "public", "sitemap.xml"), "utf8");

  it("uses valid sitemap XML structure without www URLs", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain("</urlset>");
    expect(xml).not.toContain("https://www.");
  });

  it("includes every core route, service page, and blog post", () => {
    const corePaths = [
      "/",
      "/about",
      "/services",
      "/products",
      "/gallery",
      "/blog",
      "/contact",
      "/quote",
      "/privacy",
      "/terms",
    ];
    const expectedUrls = [
      ...corePaths.map((p) => `${siteUrl}${p}`),
      ...services.map((s) => `${siteUrl}/services/${s.slug}`),
      ...blogPosts.map((b) => `${siteUrl}/blog/${b.slug}`),
    ];

    for (const url of expectedUrls) {
      expect(xml).toContain(`<loc>${url}</loc>`);
    }
  });
});
