import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rate-limit";
import { escapeHtml } from "@/lib/mail";

describe("checkRateLimit", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("allows up to 5 requests per 10-minute window and blocks the 6th", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit("quote:1.2.3.4", t0).allowed).toBe(true);
    }
    const blocked = checkRateLimit("quote:1.2.3.4", t0);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);

    // Resets after 10 minutes
    const afterWindow = checkRateLimit("quote:1.2.3.4", t0 + 10 * 60 * 1000 + 1);
    expect(afterWindow.allowed).toBe(true);
  });
});

describe("escapeHtml", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("xss")</script> & 'test'`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;"
    );
  });
});
