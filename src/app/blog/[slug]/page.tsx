import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/content/blog";
import { siteConfig } from "@/content/site";
import { buildMetadata, getBlogPostingSchema, siteUrl } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { QuoteTriggerButton } from "@/components/forms/QuoteTriggerButton";
import { ButtonLink } from "@/components/ui/Button";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      ...buildMetadata({
        title: "Article Not Found | Digital Solution, Silchar",
        description:
          "Browse practical IT guides on computers, CCTV, biometric attendance, networking, and AMC from Digital Solution in Silchar & Barak Valley.",
        path: `/blog/${slug}`,
      }),
      robots: { index: false, follow: false },
    };
  }

  return {
    ...buildMetadata({
      title: post.seoTitle,
      description: post.seoDescription,
      path: `/blog/${post.slug}`,
    }),
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [
        {
          url: `${siteUrl}/og/og-default.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blogPostingSchema = getBlogPostingSchema(post);
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageBanner
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      <article className="bg-white py-10 md:py-14">
        <div className="ds-container max-w-[860px]">
          <div className="flex flex-wrap items-center gap-4 border-b border-[var(--border)] pb-4 text-[13px] text-[var(--body)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)]">
              <User className="h-4 w-4 text-[var(--blue-600)]" aria-hidden="true" />
              {post.author}
            </span>
            <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[var(--blue-600)]" aria-hidden="true" />
              Published {post.publishedAt}
            </time>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[var(--blue-600)]" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.question}>
                <h2 className="font-heading text-[20px] font-bold text-[var(--ink)] md:text-[23px]">
                  {section.question}
                </h2>
                <p className="mt-2.5 rounded-[5px] border-l-4 border-[var(--blue-600)] bg-[#F5F8FD] px-4 py-3 text-[15.5px] leading-[1.6] font-medium text-[var(--ink)]">
                  {section.directAnswer}
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[var(--body)]">
                  {section.details}
                </p>
              </section>
            ))}
          </div>

          {/* Related Service CTA */}
          <div className="mt-10 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-6">
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              Need Help in Silchar or Barak Valley?
            </h2>
            <p className="mt-2 text-[15px] text-[var(--body)]">
              Explore our{" "}
              <Link
                href={`/services/${post.relatedServiceSlug}`}
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {post.relatedServiceLabel}
              </Link>{" "}
              page, browse{" "}
              <Link
                href="/products"
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                IT Products
              </Link>
              , or request an estimate from our Rangirkhari team.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <QuoteTriggerButton service={post.relatedServiceLabel}>
                Get a Free Quote
              </QuoteTriggerButton>
              <ButtonLink href={`/services/${post.relatedServiceSlug}`} variant="outline-light">
                View Service Details
              </ButtonLink>
            </div>
          </div>

          {/* More Guides */}
          <div className="mt-10 border-t border-[var(--border)] pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
                More IT Guides
              </h2>
              <Link
                href="/blog"
                className="font-heading inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--blue-600)] uppercase hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Articles</span>
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-4 transition-colors hover:border-[var(--blue-600)]"
                >
                  <span className="text-[11px] font-bold text-[var(--blue-600)] uppercase">
                    {other.category}
                  </span>
                  <p className="font-heading mt-1.5 text-[14px] leading-[1.4] font-bold text-[var(--ink)]">
                    {other.title}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--blue-600)]">
                    Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
    </>
  );
}
