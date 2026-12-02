"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";
import { quoteSchema, quoteServiceOptions, type QuoteFormValues } from "@/lib/validators";
import { trackEvent } from "@/lib/analytics";
import { Button } from "../ui/Button";
import { TurnstileField } from "./TurnstileField";

type QuoteFormProps = {
  preselectedService?: string;
  preselectedDetails?: string;
  onClose?: () => void;
};

export function QuoteForm({ preselectedService, preselectedDetails, onClose }: QuoteFormProps) {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "Computer & Laptop Sales & Service",
      details: "",
      preferredContact: "Call",
      companyWebsite: "",
      turnstileToken: "pending-turnstile-setup",
    },
  });

  useEffect(() => {
    if (
      preselectedService &&
      quoteServiceOptions.includes(preselectedService as (typeof quoteServiceOptions)[number])
    ) {
      setValue("service", preselectedService as (typeof quoteServiceOptions)[number]);
    }
    if (preselectedDetails !== undefined) {
      setValue("details", preselectedDetails);
    }
  }, [preselectedService, preselectedDetails, setValue]);

  const handleTurnstileToken = useCallback(
    (token: string) => {
      setValue("turnstileToken", token, { shouldValidate: false });
    },
    [setValue]
  );

  const onSubmit = async (data: QuoteFormValues) => {
    setErrorMsg("");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        errors?: Record<string, string[]>;
      } | null;

      if (!response.ok || !result?.ok) {
        const serverMsg = result?.errors?._form?.[0];
        throw new Error(
          serverMsg || `Something went wrong. Please call us on ${siteConfig.phones[0]}.`
        );
      }

      setSubmitState("success");
      trackEvent("submit_quote", { service: data.service });
      reset();
    } catch (err) {
      setSubmitState("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please call us on ${siteConfig.phones[0]}.`
      );
    }
  };

  if (submitState === "success") {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
        <p className="mt-3 text-[15px] font-medium text-[var(--ink)]">
          Thank you! Your request has been received. We will contact you shortly.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          {onClose ? (
            <Button type="button" onClick={onClose} showArrow={false}>
              Close
            </Button>
          ) : (
            <Button type="button" onClick={() => setSubmitState("idle")} showArrow={false}>
              Submit Another Quote
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-company-website">Company Website</label>
        <input
          id="quote-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <input type="hidden" {...register("turnstileToken")} />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="block text-[13px] font-medium text-[var(--ink)]">
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            placeholder="Your full name"
            className="mt-1 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("name")}
          />
          {errors.name && <p className="mt-1 text-[12px] text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-[13px] font-medium text-[var(--ink)]">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            placeholder="10-digit mobile"
            className="mt-1 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("phone")}
          />
          {errors.phone && <p className="mt-1 text-[12px] text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-email" className="block text-[13px] font-medium text-[var(--ink)]">
            Email (optional)
          </label>
          <input
            id="quote-email"
            type="email"
            placeholder="you@example.com"
            className="mt-1 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("email")}
          />
          {errors.email && <p className="mt-1 text-[12px] text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-service"
            className="block text-[13px] font-medium text-[var(--ink)]"
          >
            Service <span className="text-red-600">*</span>
          </label>
          <select
            id="quote-service"
            className="mt-1 h-11 w-full rounded-[4px] border border-[var(--border)] bg-white px-3 text-[14px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("service")}
          >
            {quoteServiceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-[12px] text-red-600">{errors.service.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="quote-details" className="block text-[13px] font-medium text-[var(--ink)]">
          Product or details (optional)
        </label>
        <textarea
          id="quote-details"
          rows={3}
          placeholder="Tell us about your requirement (quantity, location, issue, etc.)"
          className="mt-1 w-full rounded-[4px] border border-[var(--border)] p-3 text-[14px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
          {...register("details")}
        />
        {errors.details && (
          <p className="mt-1 text-[12px] text-red-600">{errors.details.message}</p>
        )}
      </div>

      <div>
        <span className="block text-[13px] font-medium text-[var(--ink)]">Preferred contact</span>
        <div className="mt-1.5 flex gap-5">
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[14px] text-[var(--ink)]">
            <input
              type="radio"
              value="Call"
              className="h-4 w-4 accent-[var(--blue-600)]"
              {...register("preferredContact")}
            />
            Call
          </label>
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[14px] text-[var(--ink)]">
            <input
              type="radio"
              value="WhatsApp"
              className="h-4 w-4 accent-[var(--blue-600)]"
              {...register("preferredContact")}
            />
            WhatsApp
          </label>
        </div>
      </div>

      <TurnstileField onToken={handleTurnstileToken} error={errors.turnstileToken?.message} />

      {submitState === "error" && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-[4px] border border-red-200 bg-red-50 p-3 text-[13px] text-red-700"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </span>
          ) : (
            "Submit Request"
          )}
        </Button>
      </div>
    </form>
  );
}
