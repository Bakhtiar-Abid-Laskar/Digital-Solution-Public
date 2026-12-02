import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Phase 5 & 6 SEO, legal pages, and 404", () => {
  test("serves sitemap.xml and robots.txt with expected routes", async ({ request }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    for (const path of [
      "/about",
      "/services",
      "/services/computer-laptop",
      "/services/cctv",
      "/products",
      "/gallery",
      "/contact",
      "/quote",
      "/privacy",
      "/terms",
    ]) {
      expect(sitemapText).toContain(path);
    }

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Disallow: /api/");
    expect(robotsText).toContain("sitemap.xml");
  });

  test("renders Privacy, Terms, and branded 404 pages cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/privacy", { waitUntil: "load" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Privacy Policy");

    await page.goto("/terms", { waitUntil: "load" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Terms of Use");

    const notFoundRes = await page.goto("/this-route-does-not-exist", { waitUntil: "load" });
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.getByText("Page not found. Let us get you back on track.")).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Home/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Contact Us/i }).first()).toBeVisible();
  });

  test("includes LocalBusiness and Service JSON-LD schemas", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const homeLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(homeLd).toContain("ComputerStore");
    expect(homeLd).toContain("7002204047");

    await page.goto("/services/cctv", { waitUntil: "load" });
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(scripts.join(" ")).toContain('"@type":"Service"');
    expect(scripts.join(" ")).toContain("CCTV Sales & Service");
  });

  test("passes axe-core WCAG 2.1 AA on Privacy, Terms, and 404", async ({ page }) => {
    for (const route of ["/privacy", "/terms", "/non-existent-page"]) {
      await page.goto(route, { waitUntil: "load" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});
