import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/styles/globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { QuoteProvider } from "@/components/forms/QuoteContext";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { CookieConsentProvider } from "@/components/analytics/CookieConsentContext";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";
import {
  buildMetadata,
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebsiteSchema,
  siteUrl,
} from "@/lib/seo";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "64x64" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  ...buildMetadata({
    title: "Digital Solution | IT, CCTV & Laptop Service in Silchar",
    description:
      "12+ years in Silchar & Barak Valley: computer & laptop sales and repair, CCTV cameras, biometric attendance, networking, IT products & AMC. Call 7002204047.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = getLocalBusinessSchema();
  const organizationJsonLd = getOrganizationSchema();
  const websiteJsonLd = getWebsiteSchema();

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[var(--body)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[4px] focus:bg-[var(--blue-600)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <CookieConsentProvider>
            <QuoteProvider>
              <TopBar />
              <Header />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
              <WhatsAppFloat />
              <MobileStickyBar />
              <ScrollToTop />
              <CookieConsentBanner />
              <QuoteModal />
            </QuoteProvider>
            <GoogleAnalytics />
          </CookieConsentProvider>
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
