"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { services } from "@/content/services";
import { blogPosts } from "@/content/blog";

type SearchResult = {
  id: string;
  type: "Service" | "Guide";
  title: string;
  summary: string;
  href: string;
  keywords: string;
};

type SiteSearchProps = {
  compact?: boolean;
  onNavigate?: () => void;
};

export function SiteSearch({ compact = false, onNavigate }: SiteSearchProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const allEntries = useMemo<SearchResult[]>(() => {
    const serviceEntries: SearchResult[] = services.map((s) => ({
      id: `service-${s.slug}`,
      type: "Service",
      title: s.title,
      summary: s.shortDescription,
      href: `/services/${s.slug}`,
      keywords: [s.title, s.shortDescription, s.intro, ...s.offerings, ...s.problems]
        .join(" ")
        .toLowerCase(),
    }));

    const blogEntries: SearchResult[] = blogPosts.map((b) => ({
      id: `blog-${b.slug}`,
      type: "Guide",
      title: b.title,
      summary: b.excerpt,
      href: `/blog/${b.slug}`,
      keywords: [
        b.title,
        b.excerpt,
        b.category,
        ...b.sections.map((sec) => `${sec.question} ${sec.directAnswer} ${sec.details}`),
      ]
        .join(" ")
        .toLowerCase(),
    }));

    return [...serviceEntries, ...blogEntries];
  }, []);

  const trimmed = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!trimmed) return compact ? [] : allEntries;
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(trimmed) ||
        entry.summary.toLowerCase().includes(trimmed) ||
        entry.keywords.includes(trimmed)
    );
  }, [allEntries, compact, trimmed]);

  return (
    <div className="w-full">
      <label htmlFor="site-search-input" className="sr-only">
        Search services and IT guides
      </label>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--body)]"
          aria-hidden="true"
        />
        <input
          id="site-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services or guides (e.g. CCTV, SSD, biometric, AMC)..."
          className="h-11 w-full rounded-[4px] border border-[var(--border)] bg-white pr-10 pl-10 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--body)]/70 focus:border-[var(--blue-600)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search query"
            className="absolute right-2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[var(--body)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {trimmed && results.length === 0 ? (
        <div
          role="status"
          className="mt-4 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-5 text-center"
        >
          <p className="font-heading text-[15px] font-bold text-[var(--ink)]">
            No matching services or guides found for &ldquo;{query.trim()}&rdquo;
          </p>
          <p className="mt-1 text-[13.5px] text-[var(--body)]">
            Try searching for laptop, CCTV, biometric, networking, printer, or AMC—or browse our
            main pages below.
          </p>
          <div className="mt-3.5 flex flex-wrap justify-center gap-3 text-[13px] font-semibold">
            <Link
              href="/services"
              onClick={onNavigate}
              className="text-[var(--blue-600)] hover:underline"
            >
              All Services
            </Link>
            <Link
              href="/blog"
              onClick={onNavigate}
              className="text-[var(--blue-600)] hover:underline"
            >
              IT Guides
            </Link>
            <Link
              href="/contact"
              onClick={onNavigate}
              className="text-[var(--blue-600)] hover:underline"
            >
              Contact Us
            </Link>
          </div>
        </div>
      ) : (
        results.length > 0 && (
          <ul className="mt-4 space-y-2.5 text-left">
            {results.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group flex items-start justify-between gap-3 rounded-[6px] border border-[var(--border)] bg-white p-3.5 transition-colors hover:border-[var(--blue-600)] hover:bg-[#F5F8FD]"
                >
                  <div className="min-w-0">
                    <span className="font-heading inline-block rounded-[3px] bg-[#EEF4FF] px-2 py-0.5 text-[10.5px] font-bold text-[var(--ink)] uppercase">
                      {item.type}
                    </span>
                    <p className="font-heading mt-1 text-[14.5px] font-bold text-[var(--ink)] group-hover:text-[var(--blue-600)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-[1.45] text-[var(--body)]">
                      {item.summary}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--blue-600)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
