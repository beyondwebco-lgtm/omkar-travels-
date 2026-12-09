import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { ContactSection } from "@/components/contact/ContactSection";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Omkar Travels | Kompally, Hyderabad",
  description:
    "Contact Omkar Travels in Kompally, Hyderabad. Call +91 98665 96584 or +91 95505 51342, WhatsApp +91 98665 96584, get directions to NCL Enclave D-Mart Backside, or send a booking enquiry.",
  path: "/contact",
  image: "/images/about/about-fleet.webp",
});

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        kicker="Contact Us"
        title="Reach Omkar Travels in Kompally"
        description="Call, WhatsApp, or visit our registered office at NCL Enclave, D-Mart Backside, Kompally, Hyderabad – 500055."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <ContactSection showHeading={false} />
      <FaqSection />
    </>
  );
}
