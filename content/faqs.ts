export type FaqItem = {
  q: string;
  a: string;
};

export const serviceFaqs: Record<string, FaqItem[]> = {
  "computer-laptop": [
    {
      q: "Do you sell both new and refurbished computers and laptops?",
      a: "Yes. Digital Solution deals in new and refurbished desktops, laptops, and custom-built PCs, along with RAM, SSD, and HDD upgrades for home, study, and office use.",
    },
    {
      q: "Which areas do you cover for computer and laptop service?",
      a: "Our shop is located at Rangirkhari Tarani Road, Silchar, Assam, and we serve customers across Silchar and all over Barak Valley.",
    },
    {
      q: "How can I request a repair estimate or upgrade quote?",
      a: "Call 7002204047 or 7002611748, chat with us on WhatsApp, or submit the Get a Quote form. Our team is available Monday to Saturday, 10:30 AM to 7:00 PM.",
    },
  ],
  cctv: [
    {
      q: "What types of CCTV systems do you install and service?",
      a: "We supply, install, and maintain dome and bullet CCTV cameras, DVR and NVR recording systems, and mobile remote viewing setups for shops, homes, schools, and offices.",
    },
    {
      q: "Do you provide CCTV site surveys and installation outside Silchar town?",
      a: "Yes. We handle CCTV site surveys, installation, repair, and maintenance across Silchar and all over Barak Valley, Assam.",
    },
    {
      q: "How do I book a CCTV site survey or quotation?",
      a: "Call 7002204047 or 7002611748, message us on WhatsApp, or use our Get a Quote form with your property type and camera requirements.",
    },
  ],
  biometric: [
    {
      q: "What biometric solutions does Digital Solution offer?",
      a: "We provide fingerprint and face attendance devices, door access control systems, attendance software and report setup, installation, training, and repair support.",
    },
    {
      q: "Where do you install biometric attendance systems?",
      a: "We supply and configure biometric attendance and access control terminals for offices, schools, shops, and institutions across Silchar and all over Barak Valley.",
    },
    {
      q: "Do you help with attendance software setup and ongoing support?",
      a: "Yes. Our technicians handle device installation, software configuration, user training, and ongoing repair or maintenance support.",
    },
  ],
  networking: [
    {
      q: "What networking services do you provide for offices and homes?",
      a: "We handle LAN and WAN setup, Wi-Fi planning and installation, router and switch configuration, structured cabling, and ongoing network maintenance.",
    },
    {
      q: "Can you set up office networks across Barak Valley?",
      a: "Yes. Our networking team supports businesses, schools, and homes in Silchar and across Barak Valley, Assam.",
    },
    {
      q: "How can I schedule a network assessment or cabling quote?",
      a: "Reach us on 7002204047 / 7002611748, WhatsApp, or our online Get a Quote form Monday to Saturday between 10:30 AM and 7:00 PM.",
    },
  ],
  "it-products": [
    {
      q: "What IT products and accessories are available at Digital Solution?",
      a: "We supply laptops, desktops, printers and cartridges, keyboards, mice, monitors, UPS and power backup units, SSDs, HDDs, RAM, cables, and networking gear.",
    },
    {
      q: "How do I check product availability and current pricing?",
      a: "Call 7002204047 or 7002611748, message us on WhatsApp, or click Enquire on our Products page for current availability and best pricing.",
    },
    {
      q: "Where is the Digital Solution store located?",
      a: "Visit us at Rangirkhari Tarani Road, Silchar, Assam (Mon–Sat, 10:30 AM – 7:00 PM). We serve customers across Silchar and all over Barak Valley.",
    },
  ],
  "amc-support": [
    {
      q: "What is included in your AMC & On-site Support service?",
      a: "Our Annual Maintenance Contracts cover scheduled preventive maintenance, priority on-site visits, multi-device coverage, and remote technical assistance.",
    },
    {
      q: "Do you provide on-site AMC support across Barak Valley?",
      a: "Yes. We provide on-site IT maintenance and support for offices, schools, and commercial setups in Silchar and all over Barak Valley.",
    },
    {
      q: "How can I request an AMC proposal for my office or school?",
      a: "Share your device count and requirements via our Get a Quote form, WhatsApp, or by calling 7002204047 / 7002611748.",
    },
  ],
};
