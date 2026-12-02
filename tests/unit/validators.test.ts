import { describe, expect, it } from "vitest";
import { contactSchema, quoteSchema } from "@/lib/validators";

describe("quoteSchema", () => {
  it("accepts a valid quote submission", () => {
    const result = quoteSchema.safeParse({
      name: "Ravi Sharma",
      phone: "7002204047",
      email: "ravi@example.com",
      service: "CCTV Sales & Service",
      details: "Need 4 dome cameras for a shop in Silchar.",
      preferredContact: "WhatsApp",
      companyWebsite: "",
      turnstileToken: "test-token",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid Indian mobile numbers and non-empty honeypot", () => {
    const result = quoteSchema.safeParse({
      name: "Ravi",
      phone: "12345",
      service: "CCTV Sales & Service",
      preferredContact: "Call",
      companyWebsite: "https://spam.example",
      turnstileToken: "test-token",
    });
    expect(result.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("accepts a valid contact submission", () => {
    const result = contactSchema.safeParse({
      name: "Ankit Das",
      phone: "+91 7002611748",
      email: "",
      subject: "General Enquiry",
      message: "Looking for laptop RAM upgrade pricing and visit hours.",
      companyWebsite: "",
      turnstileToken: "test-token",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short messages", () => {
    const result = contactSchema.safeParse({
      name: "Ankit Das",
      phone: "7002611748",
      subject: "General Enquiry",
      message: "Hi",
      companyWebsite: "",
      turnstileToken: "test-token",
    });
    expect(result.success).toBe(false);
  });
});
