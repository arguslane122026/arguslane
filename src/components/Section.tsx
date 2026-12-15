/**
 * Page section from the UI kit. `tone` sets the band colour (white, the faint
 * blue surface, or paper); `hatch` opens it with the diagonal hatched rule.
 */
export default function Section({
  id,
  tone = "white",
  hatch = false,
  className = "",
  children,
}: {
  id?: string;
  tone?: "white" | "surface" | "paper";
  hatch?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const bg = tone === "surface" ? "bg-surface" : tone === "paper" ? "bg-paper" : "bg-background";
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 lg:py-32 ${bg} ${className}`}>
      <div className="shell">
        {hatch && <div data-draw className="hatch mb-10 sm:mb-14" aria-hidden="true" />}
        {children}
      </div>
    </section>
  );
}

/** Small accent label above a heading or beside a row. */
export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`type-label ${className}`}>{children}</p>;
}

/** Label, heading and an optional description; `split` puts the description to the right. */
export function SectionIntro({
  label,
  title,
  description,
  split = false,
  as: Tag = "h2",
  id,
}: {
  label?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  split?: boolean;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div className={split ? "grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16" : ""}>
      <div>
        {label && (
          <p className="type-label mb-4">
            {label}
          </p>
        )}
        <Tag id={id} className="type-heading max-w-2xl text-ink">
          {title}
        </Tag>
      </div>
      {description && (
        <p className={`type-body max-w-xl text-muted ${split ? "lg:pb-2" : "mt-6"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

/** Two-digit index used on numbered rows and cards. */
export const pad = (i: number) => String(i + 1).padStart(2, "0");
