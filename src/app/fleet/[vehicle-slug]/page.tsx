import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { getVehicleBySlug, VEHICLES } from "@/config/fleet";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getVehicleJsonLd,
} from "@/lib/seo";
import { buildVehicleWhatsAppUrl } from "@/lib/validation";
import { VehicleGallery } from "@/components/fleet/VehicleGallery";
import { VehicleViewTracker } from "@/components/analytics/VehicleViewTracker";

export function generateStaticParams() {
  return VEHICLES.map((vehicle) => ({
    "vehicle-slug": vehicle.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "vehicle-slug": string }>;
}): Promise<Metadata> {
  const { "vehicle-slug": slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Vehicle Not Found",
    };
  }

  return buildPageMetadata({
    title: `${vehicle.name} Rental in Hyderabad`,
    description: `${vehicle.fullDescription} Enquire with Omkar Travels in Kompally, Hyderabad at ${BUSINESS_CONFIG.phoneDisplay}.`,
    path: `/fleet/${vehicle.slug}`,
    image: vehicle.image,
  });
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ "vehicle-slug": string }>;
}) {
  const { "vehicle-slug": slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const relatedVehicles = VEHICLES.filter(
    (v) => v.slug !== vehicle.slug && v.categorySlug === vehicle.categorySlug
  ).slice(0, 3);

  const fallbackRelated =
    relatedVehicles.length > 0
      ? relatedVehicles
      : VEHICLES.filter((v) => v.slug !== vehicle.slug).slice(0, 3);

  const vehicleJsonLd = getVehicleJsonLd(vehicle);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Fleet", path: "/fleet" },
    { name: vehicle.name, path: `/fleet/${vehicle.slug}` },
  ]);

  return (
    <>
      <VehicleViewTracker
        vehicleSlug={vehicle.slug}
        vehicleName={vehicle.name}
        vehicleCategory={vehicle.categorySlug}
        isLuxury={vehicle.isLuxury}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleJsonLd) }}
      />
      <VehicleViewTracker
        vehicleSlug={vehicle.slug}
        vehicleName={vehicle.name}
        vehicleCategory={vehicle.categorySlug}
        isLuxury={vehicle.isLuxury}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section
        className={`pt-28 pb-12 sm:pt-32 sm:pb-16 text-pure-white ${
          vehicle.isLuxury
            ? "relative bg-[#030407] border-b border-[#D8B673]/25 overflow-hidden"
            : "bg-navy"
        }`}
      >
        {vehicle.isLuxury && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_70%_10%,rgba(216,182,115,0.18),transparent_60%)]"
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={vehicle.isLuxury ? "/luxury-events" : "/fleet"}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-soft transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {vehicle.isLuxury
                ? "Back to Luxury & Events"
                : "Back to All Vehicles"}
            </span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold ${
                    vehicle.isLuxury
                      ? "border border-[#D8B673]/40 bg-[#D8B673]/15 text-[#EED29A] uppercase tracking-[0.18em]"
                      : "bg-gold text-navy"
                  }`}
                >
                  {vehicle.categoryLabel}
                </span>
                {vehicle.seatingDisplay && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-pure-white">
                    <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{vehicle.seatingDisplay}</span>
                  </span>
                )}
              </div>

              <h1
                className={`tracking-tight ${
                  vehicle.isLuxury
                    ? "font-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF6EE]"
                    : "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold"
                }`}
              >
                {vehicle.name}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-pure-white/80">
                {vehicle.fullDescription}
              </p>

              {vehicle.suitableEvents && vehicle.suitableEvents.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {vehicle.suitableEvents.map((evt) => (
                    <span
                      key={evt}
                      className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-soft"
                    >
                      {evt}
                    </span>
                  ))}
                </div>
              )}

              <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-pure-white/60">
                    Pricing & Availability
                  </p>
                  <p className="font-heading text-lg font-bold text-gold">
                    Request a Quote
                  </p>
                </div>
                <Link
                  href={`/book-now?${vehicle.isLuxury ? "mode=luxury&" : ""}vehicle=${vehicle.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
                >
                  <span>Enquire via Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildVehicleWhatsAppUrl(vehicle.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="vehicle_page"
                  data-vehicle-name={vehicle.name}
                  data-vehicle-slug={vehicle.slug}
                  data-vehicle-category={vehicle.categorySlug}
                  className="inline-flex items-center gap-2 rounded-full bg-pure-white px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>{vehicle.ctaLabel} on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  data-cta-location="vehicle_page"
                  data-vehicle-name={vehicle.name}
                  data-vehicle-slug={vehicle.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-pure-white hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VehicleGallery
                vehicleName={vehicle.name}
                primaryImage={
                  vehicle.isLuxury
                    ? (vehicle.luxuryImage ?? vehicle.image)
                    : vehicle.image
                }
                primaryAlt={vehicle.imageAlt}
                gallery={vehicle.gallery}
                imageNote={vehicle.imageNote}
                isLuxury={vehicle.isLuxury}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-off-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-navy mb-4">
                Key Vehicle Highlights
              </h2>
              <ul className="space-y-3">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal">
                    <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-navy mb-4">
                Recommended Travel Uses
              </h2>
              <ul className="space-y-3">
                {vehicle.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal">
                    <span className="mt-2 h-2 w-2 rounded-full bg-brand-blue shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-navy mb-6">
              Explore Other Fleet Options
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/fleet/${rel.slug}`}
                  className="group rounded-3xl bg-pure-white border border-navy/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-navy">
                    <Image
                      src={rel.image}
                      alt={rel.imageAlt}
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                      {rel.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-navy group-hover:text-brand-blue transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
