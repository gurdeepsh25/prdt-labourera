"use client";

import { RevealOnScroll } from "../RevealOnScroll";

const TESTIMONIALS = [
  {
    quote:
      "I posted a job at 9 AM and had two electricians quoting by lunchtime. The escrow meant I only paid when the work was done properly.",
    name: "Priya S.",
    role: "Homeowner, Mumbai",
    rating: 5,
  },
  {
    quote:
      "LabourEra changed my life. I went from waiting on street corners for work to picking the jobs I want, with steady weekly income.",
    name: "Ravi K.",
    role: "Electrician, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "We hire a cleaning crew every Friday through the app. Same great people, transparent pricing, no awkward cash handling.",
    name: "Aanya M.",
    role: "Office manager, Pune",
    rating: 4,
  },
] as const;

export function TestimonialsSection(): JSX.Element {
  return (
    <section id="testimonials" className="py-20">
      <div className="container-px">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="chip mb-4">Real stories</span>
          <h2 className="section-title">
            Trusted by{" "}
            <span className="text-accent">workers and customers</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="mt-16 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card flex h-full flex-col">
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 ${
                      i < t.rating
                        ? "fill-current"
                        : "fill-[rgb(var(--border-strong))]"
                    }`}
                  >
                    <path d="M12 2 14.9 8.6 22 9.3l-5.5 4.8L18.2 21 12 17.3 5.8 21l1.7-6.9L2 9.3l7.1-.7L12 2Z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-app pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 font-semibold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
