"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";
import { contactSchema, contactSubjectOptions, type ContactFormValues } from "@/lib/validators";
import { trackEvent } from "@/lib/analytics";
import { Button } from "../ui/Button";
import { TurnstileField } from "./TurnstileField";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: "General Enquiry",
      message: "",
      companyWebsite: "",
      turnstileToken: "pending-turnstile-setup",
    },
  });

  const handleTurnstileToken = useCallback(
    (token: string) => {
      setValue("turnstileToken", token, { shouldValidate: false });
    },
    [setValue]
  );

  const onSubmit = async (data: ContactFormValues) => {
    setErrorMsg("");
    try {
      const response = await fetch("/api/contact", {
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
      trackEvent("submit_contact", { subject: data.subject });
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
      <div className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
        <h2 className="font-heading mt-3 text-[20px] font-bold text-[var(--ink)]">
          Message Received
        </h2>
        <p className="mt-2 text-[15px] text-[var(--body)]">
          Thank you! Your request has been received. We will contact you shortly.
        </p>
        <div className="mt-6">
          <Button type="button" onClick={() => setSubmitState("idle")} showArrow={false}>
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="ds-card-shadow space-y-4 rounded-[6px] border border-[var(--border)] bg-white p-6 md:p-7"
      noValidate
    >
      <div>
        <h2 className="font-heading text-[20px] font-bold text-[var(--ink)] uppercase">
          Send Us a Message
        </h2>
        <p className="mt-1 text-[14px] text-[var(--body)]">
          Fill out the form below and our team will get back to you promptly.
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company-website">Company Website</label>
        <input
          id="contact-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <input type="hidden" {...register("turnstileToken")} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13.5px] font-medium text-[var(--ink)]"
          >
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            className="mt-1.5 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("name")}
          />
          {errors.name && <p className="mt-1 text-[12.5px] text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[13.5px] font-medium text-[var(--ink)]"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="10-digit mobile number"
            className="mt-1.5 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-[12.5px] text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13.5px] font-medium text-[var(--ink)]"
          >
            Email (optional)
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            className="mt-1.5 h-11 w-full rounded-[4px] border border-[var(--border)] px-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-[12.5px] text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[13.5px] font-medium text-[var(--ink)]"
          >
            Subject <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-subject"
            className="mt-1.5 h-11 w-full rounded-[4px] border border-[var(--border)] bg-white px-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
            {...register("subject")}
          >
            {contactSubjectOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.subject && (
            <p className="mt-1 text-[12.5px] text-red-600">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[13.5px] font-medium text-[var(--ink)]"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How can we help you?"
          className="mt-1.5 w-full rounded-[4px] border border-[var(--border)] p-3 text-[14.5px] text-[var(--ink)] focus:border-[var(--blue-600)] focus:outline-none"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-[12.5px] text-red-600">{errors.message.message}</p>
        )}
      </div>

      <TurnstileField onToken={handleTurnstileToken} error={errors.turnstileToken?.message} />

      {submitState === "error" && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-[4px] border border-red-200 bg-red-50 p-3 text-[13.5px] text-red-700"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </span>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
