import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Car, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Omkar Travels.",
};

export default function NotFound() {
  return (
    <section className="min-h-[78vh] bg-navy text-pure-white flex items-center justify-center px-4 pt-28 pb-20">
      <div className="mx-auto max-w-2xl text-center space-y-6">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 border border-gold/40 text-gold mx-auto">
          <Car className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
          Error 404 · Route Not Found
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
          Looks Like This Route Took a Detour
        </h1>
        <p className="text-base sm:text-lg text-pure-white/75 leading-relaxed">
          The page you are looking for does not exist or may have moved. Explore
          our fleet, request a travel quotation, or return to the Omkar Travels
          homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
          >
            <span>View Our Fleet</span>
          </Link>
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-pure-white hover:bg-white/10 transition-colors"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
