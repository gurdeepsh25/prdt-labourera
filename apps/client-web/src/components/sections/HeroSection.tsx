"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const STATS = [
  { label: "Verified workers", value: "120K+" },
  { label: "Jobs completed", value: "850K+" },
  { label: "Avg. match time", value: "< 3 min" },
  { label: "Cities covered", value: "60+" },
] as const;

export function HeroSection(): JSX.Element {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Faint grid lines, no glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.04] dark:opacity-[0.06] bg-grid-lines"
        style={{ backgroundSize: "48px 48px" }}
      />

      <div className="container-px flex min-h-screen flex-col items-center justify-center pt-20 pb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="chip mb-5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          The work platform built for real workers
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight"
        >
          Hire trusted labour.
          <br />
          <span className="text-accent">Find work that pays.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-2xl text-[15px] sm:text-base text-muted"
        >
          LabourEra connects skilled workers with the people who need them.
          Register as a labour, post a job as a customer, or hire a verified
          professional in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-7 flex flex-col sm:flex-row gap-2"
        >
          <Link href="#get-started" className="btn-primary">
            I need work done
            <ArrowIcon />
          </Link>
          <Link href="#register-labour" className="btn-ghost">
            I&apos;m looking for work
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
              className="card text-left"
            >
              <div className="font-display text-xl font-bold">{s.value}</div>
              <div className="mt-0.5 text-[11px] text-muted">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ArrowIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M5 12h14m0 0-6-6m6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
