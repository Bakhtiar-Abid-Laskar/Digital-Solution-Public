import { expect, test } from "@playwright/test";

test.describe("Home page functional checks", () => {
  test("displays exact business contact info, services, stats, and work items", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(
      page.getByText("Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam").first()
    ).toBeVisible();
    await expect(page.getByText("digitalsolution21@gmail.com").first()).toBeVisible();
    await expect(page.getByText("7002204047").first()).toBeVisible();
    await expect(page.getByText("7002611748").first()).toBeVisible();

    await expect(page.getByRole("heading", { level: 1 })).toContainText("DIGITAL");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("SOLUTION");

    await expect(page.getByText("Professional Team", { exact: true })).toBeVisible();
    await expect(page.getByText("Fast Support", { exact: true })).toBeVisible();
    await expect(page.getByText("Best Quality", { exact: true })).toBeVisible();
    await expect(page.getByText("Customer Satisfaction", { exact: true })).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "COMPUTER & LAPTOP SALES & SERVICE", level: 3 })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "CCTV SALES & SERVICE", level: 3 })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "BIOMETRIC SALES & SERVICE", level: 3 })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "NETWORKING SERVICE", level: 3 })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "IT PRODUCTS SALES & SERVICE", level: 3 })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "AMC & ON-SITE SUPPORT", level: 3 })
    ).toBeVisible();

    await expect(page.getByText("8+")).toBeVisible();
    await expect(page.getByText("1000+")).toBeVisible();
    await expect(page.getByText("5000+")).toBeVisible();

    await expect(page.getByText("CCTV Installation")).toBeVisible();
    await expect(page.getByText("Office Network Setup")).toBeVisible();
    await expect(page.getByText("Biometric Installation")).toBeVisible();
    await expect(page.getByText("Server & Data Setup")).toBeVisible();
    await expect(page.getByText("Computer Repair")).toBeVisible();
    await expect(page.getByText("Laptop Repair")).toBeVisible();
  });

  test("opens QuoteModal from Get a Quote header button", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await page.getByRole("button", { name: /get a quote/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("heading", { name: /get a free quote/i })).toBeVisible();
  });

  test("opens mobile drawer and expands services accordion on 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await page.getByRole("button", { name: /open navigation menu/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: /services/i }).click();
    await expect(page.getByText("All Services Overview")).toBeVisible();
  });
});
