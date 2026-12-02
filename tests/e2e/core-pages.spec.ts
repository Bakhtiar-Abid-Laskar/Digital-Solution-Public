import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const serviceSlugs = [
  "computer-laptop",
  "cctv",
  "biometric",
  "networking",
  "it-products",
  "amc-support",
];

test.describe("Phase 2 core pages", () => {
  test("renders About, Services overview, Contact, and all 6 Service detail pages cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // About page
    await page.goto("/about", { waitUntil: "load" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Your Trusted IT Partner in Silchar"
    );
    await expect(page.getByText("Understand your need")).toBeVisible();

    // Services overview
    await page.goto("/services", { waitUntil: "load" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Our Services");
    for (const slug of serviceSlugs) {
      await expect(page.locator(`a[href="/services/${slug}"]`).first()).toBeVisible();
    }

    // All 6 service detail pages
    for (const slug of serviceSlugs) {
      await page.goto(`/services/${slug}`, { waitUntil: "load" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("heading", { name: "What We Offer" })).toBeVisible();
      await expect(page.getByText("Need This Service? Get a Free Quote")).toBeVisible();
    }

    // Contact page
    await page.goto("/contact", { waitUntil: "load" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Get in Touch");
    await expect(page.locator("iframe")).toBeVisible();
  });

  test("passes axe-core WCAG 2.1 AA on About, Services, Service detail, and Contact", async ({
    page,
  }) => {
    for (const route of ["/about", "/services", "/services/cctv", "/contact"]) {
      await page.goto(route, { waitUntil: "load" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});
