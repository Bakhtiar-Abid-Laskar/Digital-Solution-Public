import { NextResponse } from "next/server";
import type { ZodSchema } from "zod";
import { siteConfig } from "@/content/site";
import { checkRateLimit, getClientIp } from "./rate-limit";
import { verifyTurnstileToken } from "./turnstile";

type HandleSubmissionOptions<T extends { turnstileToken: string }> = {
  request: Request;
  routeKey: string;
  schema: ZodSchema<T>;
  sendEmail: (data: T) => Promise<{ ok: boolean; mocked?: boolean }>;
};

export async function handleFormSubmission<T extends { turnstileToken: string }>({
  request,
  routeKey,
  schema,
  sendEmail,
}: HandleSubmissionOptions<T>) {
  const ip = getClientIp(request.headers);
  const rate = checkRateLimit(`${routeKey}:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          _form: [
            `Too many requests. Please wait a few minutes or call us on ${siteConfig.phones[0]}.`,
          ],
        },
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errors: { _form: ["Invalid JSON payload."] },
      },
      { status: 400 }
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          turnstileToken: ["Verification failed. Please try again."],
        },
      },
      { status: 400 }
    );
  }

  try {
    await sendEmail(parsed.data);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          _form: [`Something went wrong. Please call us on ${siteConfig.phones[0]}.`],
        },
      },
      { status: 500 }
    );
  }
}
