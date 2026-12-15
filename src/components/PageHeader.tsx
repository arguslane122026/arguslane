/** Opening of every inner page: label, large heading and a short description. */
export default function PageHeader({
  label,
  title,
  description,
}: {
  label?: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <section className="bg-background pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="shell">
        {label && <p className="type-label mb-5">{label}</p>}
        <h1 className="type-display max-w-4xl text-ink">{title}</h1>
        <p className="type-body mt-8 max-w-xl text-muted">{description}</p>
      </div>
    </section>
  );
}
