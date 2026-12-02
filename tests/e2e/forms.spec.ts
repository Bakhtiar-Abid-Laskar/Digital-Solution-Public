import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Phase 4 forms and API integration", () => {
  test("submits Quote page form successfully and shows inline errors on invalid submit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/quote", { waitUntil: "load" });

    // Trigger inline validation
    await page.getByRole("button", { name: "Submit Request" }).click();
    await expect(page.getByText("Name must be at least 2 characters.")).toBeVisible();
    await expect(page.getByText("Enter a valid 10-digit Indian mobile number.")).toBeVisible();

    // Fill valid quote form (uses unique IP header or mocked route)
    await page.route("/api/quote", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.locator("#quote-name").fill("Ravi Sharma");
    await page.locator("#quote-phone").fill("7002204047");
    await page.locator("#quote-details").fill("Need 4 CCTV cameras for my shop.");
    await page.getByRole("button", { name: "Submit Request" }).click();

    await expect(
      page.getByText("Thank you! Your request has been received. We will contact you shortly.")
    ).toBeVisible();
  });

  test("preserves user input and shows fallback phone on Contact API error", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/contact", { waitUntil: "load" });

    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          errors: { _form: ["Something went wrong. Please call us on 7002204047."] },
        }),
      });
    });

    await page.locator("#contact-name").fill("Farhan Ali");
    await page.locator("#contact-phone").fill("7002611748");
    await page.locator("#contact-message").fill("Interested in an office AMC contract.");
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(
      page.getByRole("alert").getByText("Something went wrong. Please call us on 7002204047.")
    ).toBeVisible();
    await expect(page.locator("#contact-name")).toHaveValue("Farhan Ali");
    await expect(page.locator("#contact-message")).toHaveValue(
      "Interested in an office AMC contract."
    );
  });

  test("validates /api/quote and /api/contact routes and enforces rate limiting", async ({
    request,
  }) => {
    // Invalid payload -> 400
    const badRes = await request.post("/api/quote", {
      headers: { "x-forwarded-for": "203.0.113.10" },
      data: { name: "A", phone: "123" },
    });
    expect(badRes.status()).toBe(400);

    // Valid submissions from unique test IP -> 200 for 5 requests, 429 on 6th
    const testIp = "203.0.113.77";
    for (let i = 0; i < 5; i++) {
      const okRes = await request.post("/api/contact", {
        headers: { "x-forwarded-for": testIp },
        data: {
          name: "Ankit Das",
          phone: "7002204047",
          email: "",
          subject: "General Enquiry",
          message: "Need support for laptop SSD upgrade.",
          companyWebsite: "",
          turnstileToken: "pending-turnstile-setup",
        },
      });
      expect(okRes.status()).toBe(200);
      const body = (await okRes.json()) as { ok: boolean };
      expect(body.ok).toBe(true);
    }

    const limitedRes = await request.post("/api/contact", {
      headers: { "x-forwarded-for": testIp },
      data: {
        name: "Ankit Das",
        phone: "7002204047",
        subject: "General Enquiry",
        message: "Sixth request should be rate limited.",
        companyWebsite: "",
        turnstileToken: "pending-turnstile-setup",
      },
    });
    expect(limitedRes.status()).toBe(429);
  });

  test("passes axe-core WCAG 2.1 AA on /quote", async ({ page }) => {
    await page.goto("/quote", { waitUntil: "load" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
