"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Choose Your Vehicle",
    description:
      "Explore the available vehicle categories and select the vehicle suitable for your journey.",
  },
  {
    number: "02",
    title: "Share Your Travel Details",
    description:
      "Provide your pickup location, destination, travel date and passenger requirements.",
  },
  {
    number: "03",
    title: "Receive Your Quote",
    description:
      "Contact the Omkar Travels team to confirm pricing and availability.",
  },
  {
    number: "04",
    title: "Start Your Journey",
    description:
      "Complete the booking directly with the travel team and prepare for your trip.",
  },
];

export function BookingProcessSection() {
  return (
    <section
      aria-labelledby="how-booking-works-heading"
      className="py-16 sm:py-24 bg-navy text-pure-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            How Booking Works
          </p>
          <h2
            id="how-booking-works-heading"
            className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Four Straightforward Steps
          </h2>
          <p className="mt-3 text-base sm:text-lg text-pure-white/75">
            Direct quotation and human coordination without unnecessary friction.
          </p>
        </Reveal>

        <div className="relative">
          {/* Animated Horizontal Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-white/15 overflow-hidden"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-gold via-gold/70 to-gold/20"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.1}>
                <div className="relative rounded-3xl border border-white/10 bg-navy-elevated/80 p-6 sm:p-7 h-full transition-all duration-300 hover:border-gold/40 hover:-translate-y-1 hover:shadow-2xl">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                      delay: index * 0.1,
                    }}
                    className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy font-heading text-lg font-extrabold shadow-lg mb-6 relative z-10"
                  >
                    {step.number}
                  </motion.div>
                  <h3 className="font-heading text-xl font-bold text-pure-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-pure-white/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
