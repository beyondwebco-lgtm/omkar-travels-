import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ANALYTICS_CONFIG } from "@/config/analytics";
import { BUSINESS_CONFIG } from "@/config/business";
import { SITE_KEYWORDS, getLocalBusinessJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const viewport: Viewport = {
  themeColor: "#071426",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: `${BUSINESS_CONFIG.brandName} | Car Rental & Passenger Transportation in Kompally, Hyderabad`,
    template: `%s | ${BUSINESS_CONFIG.brandName}`,
  },
  description:
    "Established in 2006 by P. Sahadev Reddy, Omkar Travels brings 20+ years of travel experience offering car rentals, luxury event cars, Toyota Innova Crysta, Tempo Travellers, and luxury buses in Kompally, Hyderabad.",
  keywords: SITE_KEYWORDS,
  authors: [{ name: BUSINESS_CONFIG.founder }],
  creator: BUSINESS_CONFIG.brandName,
  publisher: BUSINESS_CONFIG.brandName,
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONFIG.brandName,
    title: `${BUSINESS_CONFIG.brandName} | Every Journey. Every Destination.`,
    description:
      "Serving your travel needs since 2006. Registered passenger transportation and vehicle rental service in Kompally, Hyderabad — Sedans, Innova Crysta, Luxury Cars, Tempo Travellers, and Luxury Buses.",
    images: [
      {
        url: "/images/services/hero-innova-crysta.webp",
        width: 1280,
        height: 720,
        alt: "Omkar Travels Toyota Innova Crysta on Hyderabad expressway",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_CONFIG.brandName} | Travel Better`,
    description:
      "Car rentals, Tempo Travellers, and luxury buses in Kompally, Hyderabad.",
    images: ["/images/services/hero-innova-crysta.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessJsonLd = getLocalBusinessJsonLd();
  const { gtmId, gaMeasurementId, googleAdsId } = ANALYTICS_CONFIG;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-off-white text-charcoal selection:bg-gold/30 selection:text-navy">
        <Script id="google-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'granted',
              security_storage: 'granted',
              wait_for_update: 500
            });
            gtag('set', 'ads_data_redaction', true);
            gtag('set', 'url_passthrough', true);
            try {
              var saved = window.localStorage.getItem('omkar_consent_v1');
              if (saved) {
                var parsed = JSON.parse(saved);
                gtag('consent', 'update', {
                  analytics_storage: parsed.analytics_storage === 'granted' ? 'granted' : 'denied',
                  ad_storage: parsed.ad_storage === 'granted' ? 'granted' : 'denied',
                  ad_user_data: parsed.ad_user_data === 'granted' ? 'granted' : 'denied',
                  ad_personalization: parsed.ad_personalization === 'granted' ? 'granted' : 'denied'
                });
              }
            } catch (e) {}
          `}
        </Script>

        {gtmId ? (
          <>
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
              `}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        ) : (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAdsId}');
                ${
                  gaMeasurementId
                    ? `gtag('config', '${gaMeasurementId}', { allow_google_signals: true, allow_ad_personalization_signals: true });`
                    : ""
                }
              `}
            </Script>
          </>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <MotionProvider>
          <AnalyticsProvider />
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
          <CookieConsentBanner />
        </MotionProvider>
      </body>
    </html>
  );
}
