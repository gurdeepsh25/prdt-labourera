"use client";

import Link from "next/link";
import { APP_NAME } from "@labourera/config";
import { RevealOnScroll } from "./RevealOnScroll";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Services", href: "#services" },
      { label: "Categories", href: "#categories" },
    ],
  },
  {
    title: "For Workers",
    links: [
      { label: "Find jobs", href: "#" },
      { label: "Register as labour", href: "#" },
      { label: "Skill verification", href: "#" },
      { label: "Earnings & payouts", href: "#" },
    ],
  },
  {
    title: "For Customers",
    links: [
      { label: "Book a service", href: "#" },
      { label: "Customer protection", href: "#" },
      { label: "Reviews & ratings", href: "#" },
      { label: "Help center", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
] as const;

export function Footer(): JSX.Element {
  return (
    <footer className="mt-32 border-t border-app">
      <div className="container-px py-16">
        <RevealOnScroll className="grid gap-10 md:grid-cols-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d="M3 12h3l2-7 4 14 2-7h7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold">
                {APP_NAME}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted">
              The trusted marketplace connecting skilled workers with people who
              need work done. Register, match, and get paid — all in one place.
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-app">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted transition-colors hover:text-app"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealOnScroll>

        <div className="mt-14 flex flex-col gap-3 border-t border-app pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-app">
              Privacy
            </Link>
            <Link href="#" className="hover:text-app">
              Terms
            </Link>
            <Link href="#" className="hover:text-app">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
