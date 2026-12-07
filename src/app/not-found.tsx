import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-surface px-5 pb-20 pt-32">
      <div className="text-center">
        <p className="bg-gradient-to-r from-primary to-accent bg-clip-text text-7xl font-semibold text-transparent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
