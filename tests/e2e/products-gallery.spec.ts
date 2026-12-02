import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Phase 3 Products and Gallery pages", () => {
  test("filters products by category and pre-fills QuoteModal on Enquire", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/products", { waitUntil: "load" });

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Products");
    await page.getByRole("button", { name: "Biometric Devices", exact: true }).click();
    await expect(page.getByText("Fingerprint Attendance Terminal")).toBeVisible();
    await expect(page.getByText("Business & Home Laptops")).not.toBeVisible();

    await page.getByRole("button", { name: "Enquire", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.locator("#quote-details")).toHaveValue(
      "Product enquiry: Fingerprint Attendance Terminal"
    );
  });

  test("filters gallery by query parameter and opens lightbox", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/gallery?category=CCTV%20Installation", { waitUntil: "load" });

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Our Recent Work");
    await expect(page.getByRole("heading", { name: "CCTV Installation" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Laptop Repair" })).not.toBeVisible();

    // Switch back to All and open Lightbox
    await page.getByRole("button", { name: "All", exact: true }).click();
    await page
      .getByRole("button")
      .filter({ has: page.getByRole("heading", { name: "CCTV Installation" }) })
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByText("CCTV Installation (1 of 6)")).toBeVisible();

    await page.getByRole("button", { name: "Next gallery image" }).click();
    await expect(page.getByText("Office Network Setup (2 of 6)")).toBeVisible();
  });

  test("passes axe-core WCAG 2.1 AA on Products and Gallery", async ({ page }) => {
    for (const route of ["/products", "/gallery"]) {
      await page.goto(route, { waitUntil: "load" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});
