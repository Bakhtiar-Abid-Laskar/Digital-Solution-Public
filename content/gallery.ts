export const galleryCategories = [
  "All",
  "CCTV Installation",
  "Office Network Setup",
  "Biometric Installation",
  "Server & Data Setup",
  "Computer Repair",
  "Laptop Repair",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  alt: string;
  featuredOnHome?: boolean;
};

// TODO: Replace stock/reference placeholders with real installation photographs from Silchar projects
export const galleryItems: GalleryItem[] = [
  {
    id: "cctv-installation",
    title: "CCTV Installation",
    category: "CCTV Installation",
    image: "/images/work/cctv-installation.png",
    alt: "Dome and bullet CCTV security camera installation",
    featuredOnHome: true,
  },
  {
    id: "office-network-setup",
    title: "Office Network Setup",
    category: "Office Network Setup",
    image: "/images/work/office-network-setup.webp",
    alt: "Structured rack patch panel and office network cabling setup",
    featuredOnHome: true,
  },
  {
    id: "biometric-installation",
    title: "Biometric Installation",
    category: "Biometric Installation",
    image: "/images/work/biometric-installation.png",
    alt: "Fingerprint biometric attendance terminal setup",
    featuredOnHome: true,
  },
  {
    id: "server-data-setup",
    title: "Server & Data Setup",
    category: "Server & Data Setup",
    image: "/images/work/server-data-setup.jpg",
    alt: "Data center server racks and cabling installation",
    featuredOnHome: true,
  },
  {
    id: "computer-repair",
    title: "Computer Repair",
    category: "Computer Repair",
    image: "/images/work/computer-repair.jpg",
    alt: "Technician servicing desktop computer hardware",
    featuredOnHome: true,
  },
  {
    id: "laptop-repair",
    title: "Laptop Repair",
    category: "Laptop Repair",
    image: "/images/work/laptop-repair.webp",
    alt: "Laptop and desktop repair service desk",
    featuredOnHome: true,
  },
];

export const homeRecentWork = galleryItems.filter((item) => item.featuredOnHome);
