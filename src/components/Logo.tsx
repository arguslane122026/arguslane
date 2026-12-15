import ArgusRgus from "./ArgusRgus";

const tones = {
  // Steel "Argus" on light, sky on dark (the accent token switches with the theme)
  brand: { argus: "text-accent", lane: "text-ink" },
  // On steel or photography
  white: { argus: "text-white", lane: "text-white" },
  // On sky
  black: { argus: "text-black", lane: "text-black" },
};

/**
 * ArgusLane wordmark: bold "Argus" with a dot at the centre of the "g", then regular "Lane".
 */
export default function Logo({
  className = "",
  tone = "brand",
}: {
  className?: string;
  tone?: keyof typeof tones;
}) {
  const t = tones[tone];
  return (
    <span className={`inline-flex items-baseline text-xl tracking-[-0.02em] ${className}`}>
      <ArgusRgus className={t.argus} />
      <span className={`font-normal ${t.lane}`}>Lane</span>
    </span>
  );
}
