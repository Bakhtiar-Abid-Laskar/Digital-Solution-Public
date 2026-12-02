import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { IconBadge } from "./IconBadge";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group ds-card-shadow ds-card-shadow-hover flex h-full flex-col rounded-[6px] border border-[var(--border)] bg-white p-3 transition-all duration-200 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F5F8FD]">
        <Image
          src={service.cardImage}
          alt={service.imageAlt}
          width={640}
          height={400}
          sizes="(max-width: 479px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 30vw, 180px"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative z-10 -mt-3.5 flex justify-center">
        <IconBadge icon={service.icon} />
      </div>

      <h3 className="font-heading mt-2.5 text-center text-[13px] leading-[1.3] font-bold text-[var(--ink)] uppercase transition-colors group-hover:text-[var(--blue-600)]">
        {service.shortTitle}
      </h3>

      <p className="mt-1.5 text-center text-[12.5px] leading-[1.45] text-[var(--body)]">
        {service.shortDescription}
      </p>
    </Link>
  );
}
