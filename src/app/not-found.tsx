import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-[var(--surface-alt)] py-16 md:py-24">
      <div className="ds-container text-center">
        <span className="font-heading inline-block rounded-[4px] bg-[#EEF4FF] px-3 py-1 text-[13px] font-bold tracking-[0.12em] text-[var(--ink)] uppercase">
          404 Error
        </span>
        <h1 className="font-heading mt-4 text-[28px] font-extrabold text-[var(--ink)] uppercase md:text-[38px]">
          Page Not Found
        </h1>
        <p className="mx-auto mt-2.5 max-w-[460px] text-[15.5px] text-[var(--body)]">
          Page not found. Let us get you back on track.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
