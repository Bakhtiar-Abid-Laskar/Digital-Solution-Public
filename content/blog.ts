export type BlogSection = {
  question: string;
  directAnswer: string;
  details: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ssd-ram-upgrade-vs-new-laptop-silchar",
    title: "Slow Laptop or Desktop? When an SSD & RAM Upgrade Makes Sense",
    seoTitle: "Slow Laptop Upgrade Guide in Silchar | Digital Solution",
    seoDescription:
      "Learn when an SSD or RAM upgrade fixes a slow laptop or desktop vs when hardware replacement is better. Practical IT guidance in Silchar & Barak Valley.",
    excerpt:
      "Boot times dragging or apps freezing? Find out how to tell whether an SSD and RAM upgrade can restore everyday speed without buying a whole new machine.",
    category: "Computer & Laptop",
    author: "Digital Solution Team",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    relatedServiceSlug: "computer-laptop",
    relatedServiceLabel: "Computer & Laptop Sales & Service",
    sections: [
      {
        question: "Why does an older laptop or desktop suddenly feel slow?",
        directAnswer:
          "Most everyday slowdowns happen because a mechanical hard drive (HDD) bottlenecks file reads or low RAM forces the system to swap memory to disk.",
        details:
          "Modern operating systems, browsers, and office software require faster storage throughput and more memory than older spinning drives provide. Dust buildup, thermal throttling, or background malware can also slow performance even when the processor itself is still capable.",
      },
      {
        question: "When is an SSD and RAM upgrade worth doing?",
        directAnswer:
          "If your laptop or desktop has a healthy motherboard, display, and battery, upgrading from an HDD to an SSD and adding RAM usually delivers an immediate speed improvement.",
        details:
          "At Digital Solution in Rangirkhari, Silchar, we inspect your device first to verify compatible SATA or NVMe SSD slots and maximum supported RAM capacity before recommending parts. Data backup and clean OS installation can be completed alongside the upgrade.",
      },
      {
        question: "When should you consider replacing the computer instead?",
        directAnswer:
          "Replacement makes more sense when the motherboard has failed, multiple components need costly repairs, or your workload demands a newer processor generation.",
        details:
          "If you run heavy engineering, video editing, or multi-screen accounting workloads on very old hardware, our team can help compare repair costs against new or refurbished desktop and laptop options suited to your budget.",
      },
    ],
  },
  {
    slug: "how-to-choose-cctv-cameras-silchar-barak-valley",
    title: "How to Choose CCTV Cameras for Shops, Homes & Schools in Silchar",
    seoTitle: "CCTV Camera Buying Guide Silchar | Digital Solution",
    seoDescription:
      "Compare dome vs bullet CCTV cameras, DVR vs NVR recording, and mobile remote viewing setup for shops, homes, and schools in Silchar & Barak Valley.",
    excerpt:
      "Choosing the right camera placement, indoor/outdoor housing, and DVR or NVR storage helps avoid blind spots and missing footage when you need it most.",
    category: "CCTV & Surveillance",
    author: "Digital Solution Team",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    relatedServiceSlug: "cctv",
    relatedServiceLabel: "CCTV Sales & Service",
    sections: [
      {
        question: "Should you pick dome or bullet CCTV cameras?",
        directAnswer:
          "Use dome cameras for discreet indoor monitoring of shops, counters, and hallways, and bullet cameras for outdoor gates, driveways, and longer-range entrances.",
        details:
          "Dome housings blend into ceilings and resist tampering indoors, while bullet cameras provide weather-resistant visibility and clear directional coverage outside. Many properties across Silchar and Barak Valley combine both types.",
      },
      {
        question: "What is the difference between a DVR and an NVR system?",
        directAnswer:
          "DVRs work with coaxial analog/HD cameras, whereas NVRs connect to IP cameras over network cables and support higher network flexibility.",
        details:
          "Choosing between DVR and NVR depends on existing wiring, required resolution, and future expansion plans. Proper power backup via a dedicated UPS ensures your recorder stays online during power cuts.",
      },
      {
        question: "Why does a site survey matter before installation?",
        directAnswer:
          "A physical site survey prevents glare, night-vision reflection, cable damage, and entrance blind spots before any drilling starts.",
        details:
          "Digital Solution conducts site surveys across Silchar and Barak Valley to map camera angles, calculate cable runs, install DVR/NVR storage, and configure secure mobile remote viewing on your phone.",
      },
    ],
  },
  {
    slug: "biometric-attendance-setup-offices-schools-silchar",
    title: "Fingerprint vs Face Biometric Attendance Systems for Offices & Schools",
    seoTitle: "Biometric Attendance Guide Silchar | Digital Solution",
    seoDescription:
      "Compare fingerprint and face biometric attendance terminals, door access control, and attendance software setup for offices and schools in Barak Valley.",
    excerpt:
      "Moving away from manual attendance registers? Here is how offices, clinics, and schools choose between fingerprint, face recognition, and door access terminals.",
    category: "Biometric Systems",
    author: "Digital Solution Team",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    relatedServiceSlug: "biometric",
    relatedServiceLabel: "Biometric Sales & Service",
    sections: [
      {
        question: "When is a fingerprint terminal better than face recognition?",
        directAnswer:
          "Fingerprint terminals suit smaller offices and budget setups, while touchless face recognition works faster for larger staff teams, schools, or dusty work environments.",
        details:
          "In workshops or kitchens where hands may be wet or soiled, face recognition reduces failed scans and queue times at shift changes. Many modern devices also support PIN or RFID card fallback.",
      },
      {
        question: "What is required beyond mounting the biometric device?",
        directAnswer:
          "Reliable attendance tracking requires user enrollment, shift rules, attendance software installation, and staff training on report exports.",
        details:
          "Without proper network setup and report configuration, attendance logs remain stuck on the device. Our technicians configure PC software, train your admin staff, and set up door access control locks where needed.",
      },
      {
        question: "Can biometric terminals be maintained after installation?",
        directAnswer:
          "Yes—sensor cleaning, firmware checks, battery backup, and network troubleshooting keep attendance logs accurate year-round.",
        details:
          "Digital Solution provides installation, software support, and repair for biometric attendance devices across Silchar and all over Barak Valley.",
      },
    ],
  },
  {
    slug: "fix-office-wifi-dead-zones-structured-cabling",
    title: "Fixing Office Wi-Fi Dead Zones & Slow Connections with Cabling",
    seoTitle: "Office Wi-Fi & Cabling Guide Silchar | Digital Solution",
    seoDescription:
      "Stop Wi-Fi dropouts and slow file transfers in offices and schools using proper router placement, switches, and structured LAN cabling in Barak Valley.",
    excerpt:
      "Thick concrete walls and tangled patch cables slow down everyday billing, CCTV viewing, and cloud apps. See how structured LAN and Wi-Fi planning fixes it.",
    category: "Networking",
    author: "Digital Solution Team",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    relatedServiceSlug: "networking",
    relatedServiceLabel: "Networking Service",
    sections: [
      {
        question: "Why does a single Wi-Fi router fail in multi-room offices?",
        directAnswer:
          "Concrete walls, distance, and too many simultaneous devices weaken wireless signals and cause frequent disconnections away from the main router.",
        details:
          "Placing a router in one corner leaves back rooms with weak coverage. Running wired Ethernet uplinks to well-positioned access points delivers consistent speed in every room.",
      },
      {
        question: "How does structured LAN cabling improve reliability?",
        directAnswer:
          "Structured cabling routes labeled Ethernet lines neatly through switches and patch panels so desktops, printers, CCTV NVRs, and biometric devices stay stable.",
        details:
          "Loose cables and daisy-chained consumer splitters cause hard-to-trace network drops. Organized switch and router configuration keeps office billing and internet traffic predictable.",
      },
      {
        question: "How do we plan a stable network for your workspace?",
        directAnswer:
          "Digital Solution assesses floor layout, device count, and internet endpoints to design and maintain LAN, WAN, and Wi-Fi setups across Silchar and Barak Valley.",
        details:
          "Whether you are setting up a new office or fixing an existing messy rack, our networking service covers planning, router/switch setup, cabling, and ongoing maintenance.",
      },
    ],
  },
  {
    slug: "why-annual-computer-amc-prevents-downtime",
    title: "Why Regular Computer AMC Saves Offices & Shops from Costly Downtime",
    seoTitle: "Computer AMC Support Guide Silchar | Digital Solution",
    seoDescription:
      "Understand how an Annual Maintenance Contract (AMC) reduces unexpected PC, printer, and network breakdowns for offices and schools in Silchar & Barak Valley.",
    excerpt:
      "Waiting until a billing PC or office network crashes costs working hours. Learn how scheduled preventive AMC checks keep multi-device setups running smoothly.",
    category: "AMC & Support",
    author: "Digital Solution Team",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    relatedServiceSlug: "amc-support",
    relatedServiceLabel: "AMC & On-site Support",
    sections: [
      {
        question: "What problems happen when offices only call for emergency repairs?",
        directAnswer:
          "Reactive repairs lead to sudden downtime during busy hours, dust-induced overheating, unpatched software issues, and potential data loss from failing drives.",
        details:
          "For shops, clinics, schools, and offices in Silchar and Barak Valley, even a single day without a billing desktop or printer disrupts daily operations.",
      },
      {
        question: "What does an Annual Maintenance Contract (AMC) cover?",
        directAnswer:
          "An AMC provides scheduled preventive maintenance, priority on-site visits, multi-device coverage, and remote technical assistance under clear yearly terms.",
        details:
          "Regular checkups catch failing fans, full storage drives, loose network connectors, and OS errors early before they halt work.",
      },
      {
        question: "Who benefits most from an IT AMC in Barak Valley?",
        directAnswer:
          "Offices, schools, medical clinics, and retail stores running multiple desktops, laptops, printers, CCTV recorders, and biometric devices benefit most.",
        details:
          "Contact Digital Solution to discuss your device count and get a clear yearly AMC proposal tailored to your setup in Silchar or anywhere in Barak Valley.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
