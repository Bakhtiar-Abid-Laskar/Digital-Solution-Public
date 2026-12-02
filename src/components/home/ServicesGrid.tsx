import { services } from "@/content/services";
import { SectionTitle } from "../ui/SectionTitle";
import { ServiceCard } from "../ui/ServiceCard";
import { ButtonLink } from "../ui/Button";
import { FadeIn } from "../ui/FadeIn";

export function ServicesGrid() {
  return (
    <section className="bg-white py-10 md:py-14">
      <div className="ds-container">
        <SectionTitle
          title="OUR SERVICES"
          subtitle="COMPLETE IT SOLUTIONS FOR YOUR BUSINESS & HOME"
        />

        <FadeIn className="mt-8 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 xl:gap-5">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </FadeIn>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/services" variant="outline-light">
            VIEW ALL SERVICES
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
