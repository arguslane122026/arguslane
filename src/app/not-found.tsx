import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-background pb-20 pt-36">
      <div className="shell">
        <p className="type-label">404</p>
        <h1 className="type-display mt-5 max-w-3xl text-ink">page not found.</h1>
        <p className="type-body mt-8 max-w-xl text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <Button href="/" className="mt-10">
          Back to home
        </Button>
      </div>
    </section>
  );
}
