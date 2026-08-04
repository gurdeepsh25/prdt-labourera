import Link from "next/link";

/**
 * Global 404 page — required when the root layout contains client-only
 * providers (like <SmoothScrollProvider>). Without this file, Next.js falls
 * back to its auto-generated error page which renders the root layout in a
 * way that conflicts with React 19's stricter child type checking.
 */
export default function NotFound(): JSX.Element {
  return (
    <div className="container-px flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="chip mb-4">404</span>
      <h1 className="font-display text-5xl font-bold tracking-tight">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  );
}
