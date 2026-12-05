"use client";

import Script from "next/script";
import { useCookieConsent } from "./CookieConsentContext";

const PLACEHOLDER_GA_ID = "G-XXXXXXXXXX";

export function GoogleAnalytics() {
  const { consent } = useCookieConsent();
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

  // Do not load any non-essential analytics scripts until explicit user consent is granted
  if (!consent?.analytics || !gaId || gaId === PLACEHOLDER_GA_ID) {
    return null;
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
