"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Menu,
  Phone,
  X,
  ArrowUpRight,
  ChevronDown,
  Crown,
  Plane,
  Stethoscope,
} from "lucide-react";
import { BUSINESS_CONFIG, NAV_ITEMS } from "@/config/business";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const useSolidBg = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useSolidBg
          ? "bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-gradient-to-b from-navy/85 via-navy/45 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 sm:h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label={`${BUSINESS_CONFIG.brandName} — Home`}
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl py-1"
          >
            <div className="overflow-hidden rounded-xl bg-pure-white px-2.5 py-1 shadow-sm border border-gold/35 transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src="/images/logo/omkar-logo.webp"
                alt="Omkar Travels — Car Rentals, Airport Transfers, Events & Group Travel"
                width={440}
                height={157}
                unoptimized
                preload
                loading="eager"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isServices = item.href === "/services";
              const isLuxury = item.href === "/luxury-events";
              const subLinks = isLuxury
                ? [
                    { href: "/luxury-events", label: "Luxury Fleet Showcase", Icon: null },
                    { href: "/wedding-events", label: "Weddings & Event Cars", Icon: Crown },
                  ]
                : isServices
                  ? [
                      { href: "/services", label: "All Travel Services", Icon: null },
                      { href: "/airport-transfers", label: "Airport Transfers (RGIA)", Icon: Plane },
                      { href: "/doctor-transportation", label: "Doctor Transportation", Icon: Stethoscope },
                    ]
                  : null;

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : subLinks
                    ? subLinks.some((s) => pathname.startsWith(s.href))
                    : !item.href.startsWith("/#") &&
                      pathname.startsWith(item.href);

              if (subLinks) {
                const dropdownOpen = openDropdown === item.href;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`relative whitespace-nowrap inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-gold"
                            : "text-pure-white/85 hover:text-pure-white hover:bg-white/5"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="navbar-active-pill"
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-white/10"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                        <ChevronDown
                          className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-0 top-full pt-2 w-64 z-50"
                        >
                          <div className="rounded-2xl border border-white/15 bg-navy/98 backdrop-blur-xl shadow-2xl p-2 space-y-1">
                            {subLinks.map((sub) => {
                              const SubIcon = sub.Icon;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                                    pathname === sub.href ||
                                    (sub.href !== "/services" &&
                                      sub.href !== "/luxury-events" &&
                                      pathname.startsWith(sub.href))
                                      ? "bg-white/10 text-gold"
                                      : "text-pure-white/90 hover:bg-white/10 hover:text-pure-white"
                                  }`}
                                >
                                  {SubIcon && (
                                    <SubIcon
                                      className="h-4 w-4 text-gold shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>{sub.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-gold"
                      : "text-pure-white/85 hover:text-pure-white hover:bg-white/5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Phone */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="whitespace-nowrap inline-flex items-center gap-1.5 text-[13px] xl:text-sm font-medium text-pure-white/85 hover:text-gold transition-colors px-2 py-1.5"
              aria-label={`Call ${BUSINESS_CONFIG.brandName} at ${BUSINESS_CONFIG.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <motion.div
              whileHover={{ y: -1.5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link
                href="/book-now"
                className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-gold px-4 xl:px-5 py-2.5 text-[13px] xl:text-sm font-semibold text-navy shadow-sm transition-colors duration-200 hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <span>Book Your Ride</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-pure-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-navy/98 backdrop-blur-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item, index) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") &&
                      pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.22 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenPathname(null)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-gold/15 text-gold"
                          : "text-pure-white/90 hover:bg-white/5 hover:text-pure-white"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    {item.href === "/luxury-events" && (
                      <Link
                        href="/wedding-events"
                        onClick={() => setOpenPathname(null)}
                        className={`mt-1 ml-4 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          pathname.startsWith("/wedding-events")
                            ? "bg-gold/15 text-gold"
                            : "text-pure-white/80 hover:bg-white/5 hover:text-pure-white"
                        }`}
                      >
                        <Crown
                          className="h-4 w-4 text-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>Weddings &amp; Event Cars</span>
                      </Link>
                    )}
                    {item.href === "/services" && (
                      <>
                        <Link
                          href="/airport-transfers"
                          onClick={() => setOpenPathname(null)}
                          className={`mt-1 ml-4 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                            pathname.startsWith("/airport-transfers")
                              ? "bg-gold/15 text-gold"
                              : "text-pure-white/80 hover:bg-white/5 hover:text-pure-white"
                          }`}
                        >
                          <Plane
                            className="h-4 w-4 text-gold shrink-0"
                            aria-hidden="true"
                          />
                          <span>Airport Transfers</span>
                        </Link>
                        <Link
                          href="/doctor-transportation"
                          onClick={() => setOpenPathname(null)}
                          className={`mt-1 ml-4 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                            pathname.startsWith("/doctor-transportation")
                              ? "bg-gold/15 text-gold"
                              : "text-pure-white/80 hover:bg-white/5 hover:text-pure-white"
                          }`}
                        >
                          <Stethoscope
                            className="h-4 w-4 text-gold shrink-0"
                            aria-hidden="true"
                          />
                          <span>Doctor Transportation</span>
                        </Link>
                      </>
                    )}
                  </motion.div>
                );
              })}

              <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-2.5">
                {BUSINESS_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-pure-white"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Call {phone.display}</span>
                  </a>
                ))}
                <Link
                  href="/book-now"
                  onClick={() => setOpenPathname(null)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy"
                >
                  <span>Book Your Ride</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
