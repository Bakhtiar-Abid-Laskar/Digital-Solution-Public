import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildMetadata({
  title: "IT Guides & Blog | Digital Solution, Silchar, Assam",
  description:
    "Practical IT, laptop upgrade, CCTV, biometric attendance, networking, and AMC guides for homes, shops, schools, and offices in Silchar & Barak Valley.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <PageBanner
        title="IT Guides & Insights"
        subtitle="Practical answers to everyday computer, CCTV, biometric, networking, and AMC questions across Silchar and Barak Valley."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="ds-card-shadow ds-card-shadow-hover flex flex-col rounded-[6px] border border-[var(--border)] bg-white p-6 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="font-heading rounded-[3px] bg-[#EEF4FF] px-2.5 py-1 font-bold text-[var(--ink)] uppercase">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--body)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="font-heading mt-3.5 text-[18px] leading-[1.35] font-bold text-[var(--ink)]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--blue-600)]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[var(--body)]">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-[12.5px] text-[var(--body)]">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.author}
                  </span>
                  <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.publishedAt}
                  </time>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="font-heading mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--blue-600)] uppercase hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
