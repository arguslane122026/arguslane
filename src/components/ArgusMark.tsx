/**
 * Argus mark: lanes converging on one point, each leading to a watchful eye.
 * Drawn on a 100-unit grid so it stays crisp from favicon to hero size.
 */
const ringEyes = Array.from({ length: 8 }, (_, k) => {
  const a = (k / 8) * Math.PI * 2 - Math.PI / 2;
  return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38, rot: (a * 180) / Math.PI + 90 };
});

export default function ArgusMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ringEyes.map((e, i) => (
        <g key={i} transform={`translate(${e.x} ${e.y}) rotate(${e.rot})`}>
          <path d="M -8 0 Q 0 -8.5 8 0 Q 0 8.5 -8 0 Z" strokeWidth="2" />
          <circle r="1.7" fill="currentColor" stroke="none" />
        </g>
      ))}
      {/* Lanes: eight roads run from the ring of eyes to one vanishing point */}
      <path d="M 45.80 21.00 L 48.90 40.50 M 54.20 21.00 L 51.10 40.50 M 67.54 26.52 L 55.94 42.50 M 73.48 32.46 L 57.50 44.06 M 79.00 45.80 L 59.50 48.90 M 79.00 54.20 L 59.50 51.10 M 73.48 67.54 L 57.50 55.94 M 67.54 73.48 L 55.94 57.50 M 54.20 79.00 L 51.10 59.50 M 45.80 79.00 L 48.90 59.50 M 32.46 73.48 L 44.06 57.50 M 26.52 67.54 L 42.50 55.94 M 21.00 54.20 L 40.50 51.10 M 21.00 45.80 L 40.50 48.90 M 26.52 32.46 L 42.50 44.06 M 32.46 26.52 L 44.06 42.50" strokeWidth="1.5" />
      <path d="M 50.00 22.00 L 50.00 39.50 M 69.80 30.20 L 57.42 42.58 M 78.00 50.00 L 60.50 50.00 M 69.80 69.80 L 57.42 57.42 M 50.00 78.00 L 50.00 60.50 M 30.20 69.80 L 42.58 57.42 M 22.00 50.00 L 39.50 50.00 M 30.20 30.20 L 42.58 42.58" strokeWidth="1.5" strokeDasharray="3.2 3.2" strokeLinecap="round" />
      <circle cx="50" cy="50" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
