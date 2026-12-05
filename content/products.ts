export const productCategories = [
  "All",
  "Laptops & Desktops",
  "CCTV & Surveillance",
  "Biometric Devices",
  "Networking",
  "Printers & Ink",
  "Peripherals & Accessories",
  "Storage & Memory",
  "UPS & Power",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  serviceLabel: string;
  image: string;
  alt: string;
  summary: string;
  badge?: string;
};

// TODO: Replace/expand sample catalog entries with confirmed client inventory and photos
export const products: Product[] = [
  {
    id: "silver-laptop",
    name: "Business & Home Laptops",
    category: "Laptops & Desktops",
    serviceLabel: "Computer & Laptop Sales & Service",
    image: "/images/services/silver-laptop.webp",
    alt: "Modern silver laptop computer",
    summary: "New and refurbished laptops configured for office, study, and home use.",
    badge: "Call for best price",
  },
  {
    id: "desktop-tower",
    name: "Desktop & Custom PC Towers",
    category: "Laptops & Desktops",
    serviceLabel: "Computer & Laptop Sales & Service",
    image: "/images/services/desktop-tower.webp",
    alt: "Desktop ATX tower computer with RGB cooling",
    summary: "Custom-built office and performance desktops with genuine components.",
    badge: "Call for best price",
  },
  {
    id: "dome-bullet-cctv",
    name: "Dome & Bullet CCTV Cameras",
    category: "CCTV & Surveillance",
    serviceLabel: "CCTV Sales & Service",
    image: "/images/services/cctv.png",
    alt: "Dome and bullet security cameras",
    summary: "Indoor and outdoor surveillance cameras with DVR and NVR recording systems.",
    badge: "Call for best price",
  },
  {
    id: "fingerprint-terminal",
    name: "Fingerprint Attendance Terminal",
    category: "Biometric Devices",
    serviceLabel: "Biometric Sales & Service",
    image: "/images/services/biometric.png",
    alt: "Fingerprint attendance and access control terminal",
    summary: "Accurate biometric attendance and door access systems for offices and schools.",
    badge: "Call for best price",
  },
  {
    id: "network-switch-cables",
    name: "Network Switches, Routers & Cabling",
    category: "Networking",
    serviceLabel: "Networking Service",
    image: "/images/services/networking.webp",
    alt: "Network switch with ethernet patch cables",
    summary: "Managed and unmanaged switches, routers, and structured LAN cabling.",
    badge: "Call for best price",
  },
  {
    id: "ecotank-printer",
    name: "EcoTank & Office Printers",
    category: "Printers & Ink",
    serviceLabel: "IT Products Sales & Service",
    image: "/images/services/it-products.jpg",
    alt: "Inkjet EcoTank printer with ink bottle",
    summary: "High-yield printers, genuine ink bottles, and toner cartridges.",
    badge: "Call for best price",
  },
  {
    id: "peripherals-accessories",
    name: "Keyboards, Mice, Monitors & Cables",
    category: "Peripherals & Accessories",
    serviceLabel: "IT Products Sales & Service",
    image: "/images/products/peripherals-placeholder.svg",
    alt: "Wired and wireless keyboards, mice, monitors, and IT peripherals graphic",
    summary: "Wired and wireless keyboards, mice, monitors, and everyday IT accessories.",
    badge: "Call for best price",
  },
  {
    id: "storage-memory",
    name: "SSD, HDD & RAM Upgrades",
    category: "Storage & Memory",
    serviceLabel: "Computer & Laptop Sales & Service",
    image: "/images/products/storage-placeholder.svg",
    alt: "NVMe SSD, SATA hard drive, and RAM memory upgrade graphic",
    summary: "High-speed NVMe/SATA SSDs, desktop and laptop RAM, and external storage.",
    badge: "Call for best price",
  },
  {
    id: "ups-power-backup",
    name: "UPS & Power Backup Systems",
    category: "UPS & Power",
    serviceLabel: "IT Products Sales & Service",
    image: "/images/products/ups-placeholder.svg",
    alt: "Uninterruptible power supply UPS backup system graphic",
    summary: "Reliable UPS backup units for desktops, CCTV setups, and networking gear.",
    badge: "Call for best price",
  },
];
