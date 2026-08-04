"use client";

import Link from "next/link";
import { RevealOnScroll } from "../RevealOnScroll";

export function CTASection(): JSX.Element {
  return (
    <section id="get-started" className="py-20">
      <div className="container-px">
        <RevealOnScroll>
          <div className="card flex flex-col items-start justify-between gap-6 p-7 sm:p-10 md:flex-row md:items-center">
            <div>
              <span className="chip mb-3">Ready to start?</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Join thousands already{" "}
                <span className="text-accent">working smarter</span>
              </h2>
              <p className="mt-3 max-w-lg text-sm text-muted">
                Whether you&apos;re hiring or looking for work, you can be live
                in LabourEra in under a minute. No fees to join.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="#register-customer" className="btn-primary">
                Sign up as customer
              </Link>
              <Link href="#register-labour" className="btn-ghost">
                Sign up as labour
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
