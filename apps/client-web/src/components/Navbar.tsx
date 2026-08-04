"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { APP_NAME } from "@labourera/config";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#services", label: "Services" },
  { href: "#features", label: "Features" },
  { href: "#categories", label: "Categories" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Navbar(): JSX.Element {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-close the drawer if the viewport grows past the lg breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent): void => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-app border-b border-app" : "bg-transparent"
      }`}
    >
      <div className="container-px flex h-16 items-center justify-between gap-2">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 text-white">
            <LogoMark className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            {APP_NAME}
          </span>
        </Link>

        {/* Desktop only: full inline nav. Tablets (sm–lg) and phones use
            the hamburger menu so the bar never overflows. */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-app whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="#login"
            className="btn-ghost h-9 px-4 py-0 text-sm whitespace-nowrap"
          >
            Sign in
          </Link>
          <Link
            href="#get-started"
            className="btn-primary h-9 px-4 py-0 text-sm whitespace-nowrap"
          >
            Get started
          </Link>
        </div>

        {/* Right side on small/tablet: theme toggle + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            /* text-app drives the icon colour via `currentColor` -> bg-current,
               which means the lines automatically follow the active theme. */
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-app-strong text-app transition-colors hover:bg-surface"
          >
            <div className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile + tablet drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-app bg-app"
          >
            <div className="container-px flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-muted hover:bg-surface hover:text-app"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  href="#login"
                  onClick={() => setOpen(false)}
                  className="btn-ghost h-11 px-3 py-0 text-sm whitespace-nowrap"
                >
                  Sign in
                </Link>
                <Link
                  href="#get-started"
                  onClick={() => setOpen(false)}
                  className="btn-primary h-11 px-3 py-0 text-sm whitespace-nowrap"
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function LogoMark({ className = "" }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 12h3l2-7 4 14 2-7h7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
