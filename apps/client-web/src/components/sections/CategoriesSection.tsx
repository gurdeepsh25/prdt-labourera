"use client";

import { RevealOnScroll } from "../RevealOnScroll";

const CATEGORIES = [
  { name: "Construction", count: "12,400" },
  { name: "Electrical", count: "8,250" },
  { name: "Plumbing", count: "6,810" },
  { name: "Painting", count: "9,120" },
  { name: "Cleaning", count: "14,700" },
  { name: "Moving", count: "5,430" },
  { name: "Carpentry", count: "4,980" },
  { name: "Gardening", count: "3,260" },
  { name: "Tutoring", count: "7,510" },
  { name: "Beauty & care", count: "6,140" },
  { name: "Auto repair", count: "4,260" },
  { name: "Appliance repair", count: "5,890" },
] as const;

export function CategoriesSection(): JSX.Element {
  return (
    <section id="categories" className="py-20 bg-app-alt">
      <div className="container-px">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="chip mb-4">Categories</span>
          <h2 className="section-title">
            Skilled help for <span className="text-accent">every job</span>
          </h2>
          <p className="mt-3 text-sm text-muted">
            Browse the most in-demand trades. Each category is staffed by
            verified workers with reviews you can trust.
          </p>
        </RevealOnScroll>

        <RevealOnScroll
          delay={0.1}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
        >
          {CATEGORIES.map((c) => (
            <a
              key={c.name}
              href="#"
              className="card transition-colors hover:border-brand-500"
            >
              <div className="font-display text-lg font-semibold">{c.name}</div>
              <div className="mt-1 text-xs text-muted">{c.count} workers</div>
            </a>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
