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
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { buildMetadata, getLocalBusinessSchema, siteUrl } from "@/lib/seo";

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
  ...buildMetadata({
    title: "Digital Solution – Computer, CCTV & Biometric Services in Silchar",
    description:
      "Computer and laptop sales and service, CCTV, biometric, networking and IT products in Silchar, Assam. Call 7002204047.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = getLocalBusinessSchema();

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
          <QuoteProvider>
            <TopBar />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
            <QuoteModal />
          </QuoteProvider>
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
