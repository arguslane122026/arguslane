import OutlineButton from "@/components/OutlineButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-background px-5 pb-20 pt-32">
      <div className="text-center">
        <p className="font-display text-7xl text-accent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <OutlineButton href="/" className="mt-8">
          Back to home
        </OutlineButton>
      </div>
    </div>
  );
}
