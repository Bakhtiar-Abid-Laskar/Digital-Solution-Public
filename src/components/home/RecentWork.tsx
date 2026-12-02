import Image from "next/image";
import Link from "next/link";
import { homeRecentWork } from "@/content/gallery";
import { SectionTitle } from "../ui/SectionTitle";
import { ButtonLink } from "../ui/Button";
import { FadeIn } from "../ui/FadeIn";

export function RecentWork() {
  return (
    <section className="bg-white py-10 md:py-14">
      <div className="ds-container">
        <SectionTitle title="OUR RECENT WORK" />

        <FadeIn className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {homeRecentWork.map((item) => (
            <Link
              key={item.id}
              href={`/gallery?category=${encodeURIComponent(item.category)}`}
              className="group block"
            >
              <div className="ds-card-shadow ds-card-shadow-hover overflow-hidden rounded-[4px] border border-[var(--border)] bg-[#F5F8FD] transition-all duration-200 group-hover:-translate-y-1">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 180px"
                  className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 text-center text-[13px] font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--blue-600)]">
                {item.title}
              </p>
            </Link>
          ))}
        </FadeIn>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/gallery" variant="outline-light">
            VIEW GALLERY
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
