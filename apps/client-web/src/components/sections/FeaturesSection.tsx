"use client";

import { RevealOnScroll } from "../RevealOnScroll";

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "Register as a labour",
    description:
      "Create a profile, list your skills, and let customers near you discover your work in real time.",
    icon: <Icon id="worker" />,
  },
  {
    title: "Customer bookings",
    description:
      "Post a job in seconds. Get matched with vetted workers and track every step in the app.",
    icon: <Icon id="booking" />,
  },
  {
    title: "Verified & rated",
    description:
      "ID checks, skill tests, and post-job reviews keep quality high on both sides.",
    icon: <Icon id="shield" />,
  },
  {
    title: "Secure escrow payments",
    description:
      "Money is held safely until the work is approved. No more chasing invoices.",
    icon: <Icon id="escrow" />,
  },
  {
    title: "Live chat & updates",
    description:
      "Built-in messaging, photo proof of work, and real-time notifications.",
    icon: <Icon id="chat" />,
  },
  {
    title: "Available everywhere",
    description:
      "One platform on web and mobile — your jobs and profile follow you.",
    icon: <Icon id="globe" />,
  },
];

export function FeaturesSection(): JSX.Element {
  return (
    <section id="features" className="py-20">
      <div className="container-px">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="chip mb-4">Why LabourEra</span>
          <h2 className="section-title">
            Everything you need to{" "}
            <span className="text-accent">work or hire</span>
          </h2>
          <p className="mt-3 text-sm text-muted">
            From the first profile to the final payment, we keep the whole
            experience simple, safe, and fast.
          </p>
        </RevealOnScroll>

        <RevealOnScroll
          delay={0.1}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="card transition-colors hover:border-brand-500"
            >
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-brand-500/10 text-accent">
                {f.icon}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{f.description}</p>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Icon({ id }: { id: string }): JSX.Element {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-6 w-6",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (id) {
    case "worker":
      return (
        <svg {...common}>
          <circle cx="12" cy="7" r="3" />
          <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
        </svg>
      );
    case "booking":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 3v4M16 3v4" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V6l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "escrow":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="13" rx="2" />
          <path d="M3 10h18" />
          <circle cx="12" cy="14.5" r="1.5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M21 12a8 8 0 0 1-12 6.93L3 21l1.07-6A8 8 0 1 1 21 12Z" />
          <path d="M8 11h8M8 14h5" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </svg>
      );
    default:
      return <span />;
  }
}
