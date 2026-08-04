"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RevealOnScroll } from "../RevealOnScroll";

const FAQS = [
  {
    q: "Is LabourEra free to join?",
    a: "Yes — creating a profile as a customer or labour is free. We only charge a small service fee when a job is completed and paid through the platform.",
  },
  {
    q: "How do you verify workers?",
    a: "All workers complete ID verification. Many categories also require a short skill test or proof of prior work before they can accept paid jobs.",
  },
  {
    q: "When do workers get paid?",
    a: "Customers fund the job into escrow up front. As soon as the work is approved, the money is released to the worker — typically within 24 hours.",
  },
  {
    q: "Can I hire for one-off jobs and ongoing work?",
    a: "Absolutely. Post a single job, or set up a recurring booking with your favourite worker for regular services like cleaning or maintenance.",
  },
  {
    q: "What if something goes wrong?",
    a: "Our support team is available 7 days a week. Disputes can be opened from any booking, and our resolution team will mediate to a fair outcome.",
  },
] as const;

export function FAQSection(): JSX.Element {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20">
      <div className="container-px">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="chip mb-4">FAQ</span>
          <h2 className="section-title">
            Questions, <span className="text-accent">answered</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll className="mx-auto mt-14 max-w-3xl">
          <ul className="divide-y divide-[rgb(var(--border))] rounded-2xl border border-app">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="text-base font-medium">{f.q}</span>
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-app-strong text-app transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                      >
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-muted">{f.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}
