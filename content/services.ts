export type ServiceIconKey =
  "monitor" | "cctv" | "fingerprint" | "globe" | "shopping-cart" | "headset";

export type ServiceProcessStep = {
  step: string;
  title: string;
  description: string;
};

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
  problems: string[];
  offerings: string[];
  process: ServiceProcessStep[];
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
    seoTitle: "Computer & Laptop Service in Silchar | Digital Solution",
    seoDescription:
      "New and refurbished computers and laptops, hardware and software repair, RAM/SSD upgrades, and custom PC builds in Silchar and Barak Valley, Assam.",
    heroImage: "/images/services/computer-laptop.webp",
    cardImage: "/images/services/computer-laptop.webp",
    imageAlt: "Desktop tower PC and silver laptop for sales, upgrade, and repair",
    icon: "monitor",
    intro:
      "New and refurbished computers and laptops, plus expert repair for every make across Silchar and Barak Valley.",
    problems: [
      "Slow boot times, freezing apps, and low storage space on older laptops or desktops",
      "Hardware faults such as overheating, broken hinges, faulty keyboards, or power issues",
      "Operating system crashes, virus infections, and urgent data backup or recovery needs",
      "Finding dependable new, refurbished, or custom-built PCs suited to office or study budgets",
    ],
    offerings: [
      "New laptop and desktop sales",
      "Hardware and software repair",
      "RAM, SSD and HDD upgrades",
      "OS installation and data backup",
      "Virus removal",
      "Custom-built PCs",
    ],
    process: [
      {
        step: "01",
        title: "Diagnose the Issue",
        description:
          "Bring your device to our Rangirkhari store or describe the symptoms by phone or WhatsApp.",
      },
      {
        step: "02",
        title: "Clear Recommendation",
        description:
          "We confirm whether repair, SSD/RAM upgrade, or replacement fits best and share a clear estimate.",
      },
      {
        step: "03",
        title: "Repair or Build",
        description:
          "Certified technicians complete component replacement, clean OS installation, or custom assembly.",
      },
      {
        step: "04",
        title: "Testing & Handover",
        description:
          "Every system is stress-tested for stability and performance before handover and support.",
      },
    ],
    galleryCategory: "Computer Repair",
  },
  {
    slug: "cctv",
    title: "CCTV Sales & Service",
    shortTitle: "CCTV SALES & SERVICE",
    shortDescription: "We provide CCTV camera installation and maintenance services.",
    seoTitle: "CCTV Camera Installation in Silchar | Digital Solution",
    seoDescription:
      "Dome and bullet CCTV camera sales, DVR/NVR installation, site surveys, mobile remote viewing, and maintenance across Silchar and Barak Valley, Assam.",
    heroImage: "/images/services/cctv.png",
    cardImage: "/images/services/cctv.png",
    imageAlt: "Dome and bullet CCTV security cameras",
    icon: "cctv",
    intro:
      "Complete surveillance camera installation and maintenance for shops, homes, schools and offices across Silchar and Barak Valley.",
    problems: [
      "Blind spots around shop entrances, cash counters, gates, corridors, or godowns",
      "Blurry night-vision footage, disconnected cameras, or unrecorded DVR/NVR hard drives",
      "Unable to view live or recorded camera feeds remotely on mobile phones",
      "Exposed or messy cabling vulnerable to weather and power interruptions",
    ],
    offerings: [
      "Dome and bullet cameras",
      "DVR and NVR systems",
      "Site survey and installation",
      "Mobile remote viewing setup",
      "Repair and annual maintenance",
    ],
    process: [
      {
        step: "01",
        title: "On-Site Survey",
        description:
          "We inspect entrances, lighting, and blind spots at your home, shop, school, or office.",
      },
      {
        step: "02",
        title: "Camera & Storage Plan",
        description:
          "We recommend the right mix of dome/bullet cameras and DVR or NVR recording capacity.",
      },
      {
        step: "03",
        title: "Neat Installation",
        description:
          "Our team mounts cameras, routes protected cabling, and sets up recorder and power backup.",
      },
      {
        step: "04",
        title: "Mobile App & Support",
        description:
          "We configure mobile remote viewing, test playback, and remain available for ongoing maintenance.",
      },
    ],
    galleryCategory: "CCTV Installation",
  },
  {
    slug: "biometric",
    title: "Biometric Sales & Service",
    shortTitle: "BIOMETRIC SALES & SERVICE",
    shortDescription: "Biometric attendance & access control system sales, installation & support.",
    seoTitle: "Biometric Attendance in Silchar | Digital Solution",
    seoDescription:
      "Fingerprint and face biometric attendance devices, door access control, report software setup, training, and repair across Silchar and Barak Valley.",
    heroImage: "/images/services/biometric.png",
    cardImage: "/images/services/biometric.png",
    imageAlt: "Fingerprint biometric attendance and access control terminal",
    icon: "fingerprint",
    intro:
      "Accurate fingerprint and face attendance and door access control systems installed and supported across Silchar and Barak Valley.",
    problems: [
      "Manual paper attendance registers causing payroll errors and proxy entries",
      "Biometric devices installed without working PC software or monthly report exports",
      "Uncontrolled entry at office rooms, clinics, or server areas needing access control",
      "Fingerprint read failures or sync disconnects that stall daily attendance tracking",
    ],
    offerings: [
      "Fingerprint and face attendance devices",
      "Door access control",
      "Software and report setup",
      "Installation and training",
      "Support and repair",
    ],
    process: [
      {
        step: "01",
        title: "Requirement Review",
        description:
          "We assess staff count, shift rules, and entry doors for fingerprint, face, or access terminals.",
      },
      {
        step: "02",
        title: "Hardware Mounting",
        description:
          "Technicians mount the terminal and wire power, network connectivity, or door locks cleanly.",
      },
      {
        step: "03",
        title: "Software & Reports",
        description:
          "We configure attendance software, enroll staff profiles, and set up exportable reports.",
      },
      {
        step: "04",
        title: "Staff Training & Care",
        description:
          "Your team learns daily report generation, backed by ongoing repair and troubleshooting support.",
      },
    ],
    galleryCategory: "Biometric Installation",
  },
  {
    slug: "networking",
    title: "Networking Service",
    shortTitle: "NETWORKING SERVICE",
    shortDescription:
      "LAN, WAN, Wi-Fi setup, router configuration, network maintenance and support.",
    seoTitle: "Networking & Wi-Fi Setup in Silchar | Digital Solution",
    seoDescription:
      "LAN and WAN setup, office Wi-Fi planning, router and switch configuration, structured cabling, and network maintenance in Silchar and Barak Valley.",
    heroImage: "/images/services/networking.webp",
    cardImage: "/images/services/networking.webp",
    imageAlt: "Network switch and blue ethernet patch cables",
    icon: "globe",
    intro:
      "Stable, secure LAN, Wi-Fi, and structured cabling networks for businesses, schools, and homes across Silchar and Barak Valley.",
    problems: [
      "Wi-Fi dead zones and frequent disconnects across multi-room offices or multi-floor buildings",
      "Slow file sharing, printer dropouts, or billing software interruptions over unstable LAN",
      "Tangled, unlabeled Ethernet cables and unconfigured routers or switches",
      "Setting up reliable network connectivity for new offices, computer labs, or CCTV NVRs",
    ],
    offerings: [
      "LAN and WAN setup",
      "Wi-Fi planning and installation",
      "Router and switch configuration",
      "Structured cabling",
      "Network maintenance",
    ],
    process: [
      {
        step: "01",
        title: "Site & Load Check",
        description:
          "We map room walls, endpoint count, and bandwidth needs for wired and wireless coverage.",
      },
      {
        step: "02",
        title: "Topology Design",
        description:
          "We plan router placement, switch capacity, and structured cabling routes for clean maintenance.",
      },
      {
        step: "03",
        title: "Cabling & Config",
        description:
          "Our engineers lay and terminate LAN cabling, mount switches, and configure secure Wi-Fi.",
      },
      {
        step: "04",
        title: "Speed & Failover Test",
        description:
          "Every port and wireless zone is verified for consistent speed and reliable day-to-day uptime.",
      },
    ],
    galleryCategory: "Office Network Setup",
  },
  {
    slug: "it-products",
    title: "IT Products Sales & Service",
    shortTitle: "IT PRODUCTS SALES & SERVICE",
    shortDescription:
      "All types of IT products, accessories & peripherals available at best price.",
    seoTitle: "IT Products & Accessories in Silchar | Digital Solution",
    seoDescription:
      "Genuine printers, ink cartridges, keyboards, mice, monitors, UPS backup, SSDs, RAM, and cables at Digital Solution in Silchar, serving Barak Valley.",
    heroImage: "/images/services/it-products.jpg",
    cardImage: "/images/services/it-products.jpg",
    imageAlt: "Inkjet EcoTank printer and IT peripherals",
    icon: "shopping-cart",
    intro:
      "Genuine IT products, peripherals, UPS units, and accessories at fair prices for Silchar and Barak Valley.",
    problems: [
      "Difficulty sourcing genuine printers, ink bottles, toner cartridges, and compatible cables locally",
      "Data loss or hardware damage during sudden power cuts without reliable UPS backup",
      "Worn keyboards, mice, monitors, or external storage slowing down everyday office work",
      "Uncertainty around hardware compatibility when buying RAM, SSDs, or peripherals",
    ],
    offerings: [
      "Printers and cartridges",
      "Keyboards, mice, monitors",
      "UPS and power backup",
      "Storage, memory and cables",
      "Warranty support",
    ],
    process: [
      {
        step: "01",
        title: "Share Your Need",
        description:
          "Call, message on WhatsApp, or visit our store with your device model or office requirement.",
      },
      {
        step: "02",
        title: "Compatibility Match",
        description:
          "We verify exact model compatibility for cartridges, UPS load, RAM, SSDs, or peripherals.",
      },
      {
        step: "03",
        title: "Genuine Supply",
        description:
          "Pick up at Rangirkhari or arrange delivery and setup across Silchar and Barak Valley.",
      },
      {
        step: "04",
        title: "After-Sales Help",
        description:
          "Count on local guidance and manufacturer warranty assistance whenever you need support.",
      },
    ],
    galleryCategory: "Computer Repair",
  },
  {
    slug: "amc-support",
    title: "AMC & On-site Support",
    shortTitle: "AMC & ON-SITE SUPPORT",
    shortDescription: "Annual Maintenance Contract & on-site technical support available.",
    seoTitle: "AMC & On-Site IT Support in Silchar | Digital Solution",
    seoDescription:
      "Annual maintenance contracts with scheduled preventive checks, priority on-site visits, and multi-device IT support across Silchar and Barak Valley.",
    heroImage: "/images/services/amc-support.jpg",
    cardImage: "/images/services/amc-support.jpg",
    imageAlt: "Technician repairing desktop PC hardware on-site",
    icon: "headset",
    intro:
      "Annual maintenance contracts and priority on-site support across Silchar and Barak Valley so your systems never stop your work.",
    problems: [
      "Unexpected PC, printer, or network breakdowns halting billing counters and office work",
      "Lack of regular dust cleaning, thermal care, and storage health checks across multiple systems",
      "No dedicated technician on call when schools, clinics, or offices need urgent troubleshooting",
      "Unpredictable ad-hoc repair expenses instead of planned yearly IT maintenance",
    ],
    offerings: [
      "Scheduled preventive maintenance",
      "Priority on-site visits",
      "Multi-device coverage",
      "Clear yearly pricing",
      "Remote assistance",
    ],
    process: [
      {
        step: "01",
        title: "Inventory Audit",
        description:
          "We list your desktops, laptops, printers, networking gear, CCTV, and biometric devices.",
      },
      {
        step: "02",
        title: "AMC Proposal",
        description:
          "We prepare a clear yearly coverage plan matching your visit frequency and response needs.",
      },
      {
        step: "03",
        title: "Preventive Visits",
        description:
          "Scheduled inspections catch hardware wear, overheating, and software issues early.",
      },
      {
        step: "04",
        title: "Priority Support",
        description:
          "When urgent issues arise, get fast remote assistance or priority on-site visits across Barak Valley.",
      },
    ],
    galleryCategory: "Server & Data Setup",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
