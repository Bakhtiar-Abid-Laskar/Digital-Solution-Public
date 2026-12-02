export type NavLink = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export type StatItem = {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  icon: "users" | "user-check" | "target";
};

export type FeatureStripItem = {
  id: string;
  icon: "users" | "zap" | "award" | "smile";
  title: string;
  subtitle: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  address: string;
  shortLocation: string;
  phones: string[];
  email: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  hours: { days: string; time: string }[];
  social: {
    facebook: string;
    instagram: string;
    maps: string;
  };
  stats: StatItem[];
  navLinks: NavLink[];
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: string;
    imageAlt: string;
  };
  featureStrip: FeatureStripItem[];
  whyChoose: {
    titleLine1: string;
    titleLine2: string;
    items: string[];
    cta: { label: string; href: string };
    shopImage: string;
    shopImageAlt: string;
  };
  footer: {
    description: string;
    quickLinks: NavLink[];
    creditPrefix: string;
    creditSuffix: string;
  };
};

export const siteConfig: SiteConfig = {
  name: "Digital Solution",
  tagline: "Smart Solution for a Digital Future",
  address: "Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam",
  shortLocation: "Silchar, Assam",
  phones: ["7002204047", "7002611748"],
  email: "digitalsolution21@gmail.com",
  whatsapp: "917002204047",
  whatsappDisplay: "+91 7002204047",
  whatsappUrl: "https://wa.me/917002204047?text=Hello%20Digital%20Solution",
  hours: [
    { days: "Mon - Sat", time: "9:00 AM - 7:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  social: {
    // TODO: Replace placeholder URLs with actual Digital Solution Facebook, Instagram, and Google Maps links
    facebook: "https://www.facebook.com/#todo-digital-solution-facebook",
    instagram: "https://www.instagram.com/#todo-digital-solution-instagram",
    maps: "https://maps.google.com/?q=Rangirkhari+Tarani+Road+Silchar+Assam#todo-exact-maps-link",
  },
  stats: [
    {
      id: "experience",
      value: "8+",
      numericValue: 8,
      suffix: "+",
      label: "Years of Experience",
      icon: "users",
    },
    {
      id: "customers",
      value: "1000+",
      numericValue: 1000,
      suffix: "+",
      label: "Happy Customers",
      icon: "user-check",
    },
    {
      id: "projects",
      value: "5000+",
      numericValue: 5000,
      suffix: "+",
      label: "Projects Completed",
      icon: "target",
    },
  ],
  navLinks: [
    { label: "HOME", href: "/" },
    { label: "ABOUT US", href: "/about" },
    { label: "SERVICES", href: "/services", hasDropdown: true },
    { label: "PRODUCTS", href: "/products" },
    { label: "GALLERY", href: "/gallery" },
    { label: "CONTACT US", href: "/contact" },
  ],
  hero: {
    badge: "WELCOME TO",
    titleLine1: "DIGITAL",
    titleLine2: "SOLUTION",
    subtitle: "SMART SOLUTION FOR A DIGITAL FUTURE",
    description:
      "We provide reliable IT solutions including Computer & Laptop Sales & Service, CCTV, Biometric, Networking and all kinds of IT Products Sales & Service.",
    primaryCta: { label: "OUR SERVICES", href: "/services" },
    secondaryCta: { label: "CONTACT US", href: "/contact" },
    // TODO: Replace composite placeholder with final transparent hero cluster artwork from designer/mockup
    image: "/images/hero/hero-cluster.webp",
    imageAlt:
      "Desktop gaming tower, silver laptop, dome and bullet CCTV cameras, biometric attendance terminal, and network switch",
  },
  featureStrip: [
    {
      id: "team",
      icon: "users",
      title: "Professional Team",
      subtitle: "Expert & Certified Engineers",
    },
    {
      id: "support",
      icon: "zap",
      title: "Fast Support",
      subtitle: "Quick & Reliable Service",
    },
    {
      id: "quality",
      icon: "award",
      title: "Best Quality",
      subtitle: "Genuine Products",
    },
    {
      id: "satisfaction",
      icon: "smile",
      title: "Customer Satisfaction",
      subtitle: "Our Top Priority",
    },
  ],
  whyChoose: {
    titleLine1: "WHY CHOOSE",
    titleLine2: "DIGITAL SOLUTION?",
    items: [
      "Experienced & Certified Technicians",
      "Genuine Products & Best Quality",
      "Quick Response & On-time Service",
      "Affordable Prices",
      "100% Customer Satisfaction",
    ],
    cta: { label: "ABOUT US", href: "/about" },
    // TODO: Replace placeholder SVG with real shop front photo (800x600) showing Digital Solution signboard
    shopImage: "/images/shop/shop-front-placeholder.svg",
    shopImageAlt:
      "Digital Solution storefront at Rangirkhari Tarani Road, Shop No. 10, Silchar, Assam",
  },
  footer: {
    description:
      "We are committed to provide advanced and reliable IT solutions to our customers with the best quality service and support.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    creditPrefix: "Designed with",
    creditSuffix: "for a Digital Future",
  },
};
