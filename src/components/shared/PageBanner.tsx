import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({
  kicker,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative bg-navy text-pure-white pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,166,107,0.16),transparent_48%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-pure-white/70">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 text-pure-white/40"
                    aria-hidden="true"
                  />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-gold transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          {kicker}
        </p>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-pure-white/78">
          {description}
        </p>
      </div>
    </section>
  );
}
