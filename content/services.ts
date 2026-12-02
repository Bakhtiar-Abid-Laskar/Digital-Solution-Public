export type ServiceIconKey =
  "monitor" | "cctv" | "fingerprint" | "globe" | "shopping-cart" | "headset";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  cardImage: string;
  imageAlt: string;
  icon: ServiceIconKey;
  intro: string;
  offerings: string[];
  galleryCategory: string;
  faqs?: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "computer-laptop",
    title: "Computer & Laptop Sales & Service",
    shortTitle: "COMPUTER & LAPTOP SALES & SERVICE",
    shortDescription:
      "We deal in all kinds of computer & laptop sales, repair, upgrade & maintenance.",
    seoTitle: "Computer & Laptop Service in Silchar – Digital Solution",
    seoDescription:
      "New and refurbished computers and laptops, hardware repair, SSD/RAM upgrades and maintenance in Silchar, Assam.",
    heroImage: "/images/services/computer-laptop.png",
    cardImage: "/images/services/computer-laptop.png",
    imageAlt: "Desktop tower PC and silver laptop for sales, upgrade, and repair",
    icon: "monitor",
    intro: "New and refurbished computers and laptops, plus expert repair for every make.",
    offerings: [
      "New laptop and desktop sales",
      "Hardware and software repair",
      "RAM, SSD and HDD upgrades",
      "OS installation and data backup",
      "Virus removal",
      "Custom-built PCs",
    ],
    galleryCategory: "Computer Repair",
  },
  {
    slug: "cctv",
    title: "CCTV Sales & Service",
    shortTitle: "CCTV SALES & SERVICE",
    shortDescription: "We provide CCTV camera installation and maintenance services.",
    seoTitle: "CCTV Camera Installation in Silchar – Digital Solution",
    seoDescription: "CCTV sales, installation and maintenance for shops, homes and offices.",
    heroImage: "/images/services/cctv.png",
    cardImage: "/images/services/cctv.png",
    imageAlt: "Dome and bullet CCTV security cameras",
    icon: "cctv",
    intro: "Complete surveillance for shops, homes, schools and offices.",
    offerings: [
      "Dome and bullet cameras",
      "DVR and NVR systems",
      "Site survey and installation",
      "Mobile remote viewing setup",
      "Repair and annual maintenance",
    ],
    galleryCategory: "CCTV Installation",
  },
  {
    slug: "biometric",
    title: "Biometric Sales & Service",
    shortTitle: "BIOMETRIC SALES & SERVICE",
    shortDescription: "Biometric attendance & access control system sales, installation & support.",
    seoTitle: "Biometric Attendance Systems in Silchar – Digital Solution",
    seoDescription:
      "Fingerprint and face attendance devices, door access control, software setup and support in Silchar, Assam.",
    heroImage: "/images/services/biometric.png",
    cardImage: "/images/services/biometric.png",
    imageAlt: "Fingerprint biometric attendance and access control terminal",
    icon: "fingerprint",
    intro: "Attendance and access control that is accurate and easy to manage.",
    offerings: [
      "Fingerprint and face attendance devices",
      "Door access control",
      "Software and report setup",
      "Installation and training",
      "Support and repair",
    ],
    galleryCategory: "Biometric Installation",
  },
  {
    slug: "networking",
    title: "Networking Service",
    shortTitle: "NETWORKING SERVICE",
    shortDescription:
      "LAN, WAN, Wi-Fi setup, router configuration, network maintenance and support.",
    seoTitle: "Networking Services in Silchar – Digital Solution",
    seoDescription:
      "LAN, WAN, Wi-Fi planning, router configuration and structured cabling services in Silchar and Barak Valley.",
    heroImage: "/images/services/networking.webp",
    cardImage: "/images/services/networking.webp",
    imageAlt: "Network switch and blue ethernet patch cables",
    icon: "globe",
    intro: "Stable, secure networks for business and home.",
    offerings: [
      "LAN and WAN setup",
      "Wi-Fi planning and installation",
      "Router and switch configuration",
      "Structured cabling",
      "Network maintenance",
    ],
    galleryCategory: "Office Network Setup",
  },
  {
    slug: "it-products",
    title: "IT Products Sales & Service",
    shortTitle: "IT PRODUCTS SALES & SERVICE",
    shortDescription:
      "All types of IT products, accessories & peripherals available at best price.",
    seoTitle: "IT Products & Accessories in Silchar – Digital Solution",
    seoDescription:
      "Printers, cartridges, keyboards, mice, monitors, UPS, storage and cables at Digital Solution, Silchar.",
    heroImage: "/images/services/it-products.jpg",
    cardImage: "/images/services/it-products.jpg",
    imageAlt: "Inkjet EcoTank printer and IT peripherals",
    icon: "shopping-cart",
    intro: "Genuine IT products and accessories at fair prices.",
    offerings: [
      "Printers and cartridges",
      "Keyboards, mice, monitors",
      "UPS and power backup",
      "Storage, memory and cables",
      "Warranty support",
    ],
    galleryCategory: "Computer Repair",
  },
  {
    slug: "amc-support",
    title: "AMC & On-site Support",
    shortTitle: "AMC & ON-SITE SUPPORT",
    shortDescription: "Annual Maintenance Contract & on-site technical support available.",
    seoTitle: "AMC & On-Site IT Support in Silchar – Digital Solution",
    seoDescription:
      "Scheduled preventive maintenance, priority on-site visits and multi-device AMC support in Silchar, Assam.",
    heroImage: "/images/services/amc-support.jpg",
    cardImage: "/images/services/amc-support.jpg",
    imageAlt: "Technician repairing desktop PC hardware on-site",
    icon: "headset",
    intro: "Annual maintenance contracts so your systems never stop your work.",
    offerings: [
      "Scheduled preventive maintenance",
      "Priority on-site visits",
      "Multi-device coverage",
      "Clear yearly pricing",
      "Remote assistance",
    ],
    galleryCategory: "Server & Data Setup",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
