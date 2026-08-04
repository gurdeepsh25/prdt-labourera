"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Global error boundary — required for the same reason as `not-found.tsx`.
 * Without it, Next.js renders its default error page which is incompatible
 * with React 19's stricter child type checking inside our root layout.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): JSX.Element {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <div className="container-px flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="chip mb-4">Error</span>
      <h1 className="font-display text-5xl font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-muted">
        An unexpected error occurred. You can try again, or head back home.
      </p>
      <div className="mt-6 flex gap-2">
        <button type="button" onClick={reset} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-ghost">
          Back to home
        </Link>
      </div>
    </div>
  );
}
