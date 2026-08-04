"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealOnScroll } from "../RevealOnScroll";

const SERVICES = [
  {
    name: "Construction",
    blurb: "Masons, helpers, site supervisors and full crews for any project.",
    icon: "🏗️",
    price: "From ₹499/day",
  },
  {
    name: "Electrical",
    blurb: "Licensed electricians for wiring, repairs, and installations.",
    icon: "⚡",
    price: "From ₹349/visit",
  },
  {
    name: "Plumbing",
    blurb: "Pipe fixes, fittings, bathroom installs and emergency support.",
    icon: "🔧",
    price: "From ₹299/visit",
  },
  {
    name: "Painting",
    blurb: "Interior, exterior, texture finishes — measured and mess-free.",
    icon: "🎨",
    price: "From ₹18/sq.ft",
  },
  {
    name: "Cleaning",
    blurb: "One-time deep cleans, move-in/out, and weekly housekeeping.",
    icon: "🧹",
    price: "From ₹799/session",
  },
  {
    name: "Moving",
    blurb: "Packers, movers, and helpers for local and intercity shifts.",
    icon: "📦",
    price: "From ₹1,499/move",
  },
  {
    name: "Carpentry",
    blurb: "Custom furniture, repairs, modular kitchen and door work.",
    icon: "🪚",
    price: "From ₹249/visit",
  },
  {
    name: "Tutoring",
    blurb: "Verified tutors for school subjects, languages, and skills.",
    icon: "📚",
    price: "From ₹299/hr",
  },
] as const;

/**
 * ServicesSection — sticky horizontal-scroll rail of service cards.
 *
 * Mechanism
 * ---------
 *  - The section is `h-[300vh]` so the user has to scroll 3 viewports to
 *    pass through it.
 *  - The inner rail is `sticky top-0` so it pins while the user scrolls.
 *  - The horizontal translate is driven by framer-motion's `useScroll`
 *    scoped to the section, producing a smooth 1:1 horizontal scroll
 *    effect without any JS scroll interception.
 */
export function ServicesSection(): JSX.Element {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // 0..1 across the section -> 0%..-72% horizontal shift (fits 8 cards)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <section
      id="services"
      ref={ref}
      className="relative"
      style={{ height: "320vh" }}
    >
      <div className="sticky top-0 flex h-screen flex-col">
        {/* pt-24 (96px) clears the fixed 64px header with a 32px gap so the
            "Services" chip and heading never sit behind the navbar. */}
        <div className="container-px pt-24">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="chip">Services</span>
                <h2 className="mt-3 section-title">
                  Every trade, <span className="text-accent">on demand</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">
                Scroll to explore the full catalogue — or
                <Link
                  href="#get-started"
                  className="ml-1 text-accent hover:underline"
                >
                  post a job
                </Link>{" "}
                and we&apos;ll match you in minutes.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        <div className="relative mt-8 flex-1 overflow-hidden">
          {/* Faint side masks (no glass, just a soft fade-out) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[rgb(var(--bg))] to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[rgb(var(--bg))] to-transparent"
          />

          <motion.div
            style={{ x }}
            className="absolute left-0 top-0 flex h-full items-center gap-4 pl-[max(2.5rem,calc((100vw-80rem)/2))] pr-10"
          >
            {SERVICES.map((s, i) => (
              <article
                key={s.name}
                className="card relative flex h-[48%] w-[68vw] max-w-[300px] flex-col justify-between sm:w-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden>
                      {s.icon}
                    </span>
                    <span className="text-[10px] font-medium text-subtle">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(SERVICES.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-muted leading-snug">
                    {s.blurb}
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-[12px] font-semibold text-accent">
                    {s.price}
                  </span>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-[12px] font-medium hover:underline"
                  >
                    Book now
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                      <path
                        d="M5 12h14m0 0-6-6m6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}

            {/* Closing CTA card */}
            <article className="card flex h-[48%] w-[68vw] max-w-[300px] flex-col justify-center text-center sm:w-[300px]">
              <h3 className="font-display text-lg font-semibold">
                Don&apos;t see your trade?
              </h3>
              <p className="mt-1.5 text-[13px] text-muted">
                We&apos;re adding new categories every month.
              </p>
              <Link href="#get-started" className="btn-primary mt-4">
                Request a category
              </Link>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
