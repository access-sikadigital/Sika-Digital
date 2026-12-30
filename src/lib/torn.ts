/** The torn lime strip from the hero, shared with the client offer pages. */

/* The same feTurbulence noise as the `grain` utility, reused on the lime strip
   so it reads as printed paper rather than a flat CSS fill. */
export const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* Torn edges. Many small irregular steps along the top and bottom and a faint
   wobble down the sides, so the strip reads as ripped paper rather than a
   banner with cut ends. Built once at module load from a fixed formula and
   rounded, so the server and client produce the same string. Percentages, so
   the tear scales with the type. */
export const TORN = (() => {
  const steps = 28;
  /* Deterministic 0..1 jitter per point. */
  const jag = (i: number, seed: number) =>
    Math.abs(Math.sin(i * 12.9898 + seed) * 43758.5453) % 1;
  const pt = (x: number, y: number) => `${x.toFixed(1)}% ${y.toFixed(1)}%`;

  const pts: string[] = [];
  for (let i = 0; i <= steps; i++)
    pts.push(pt((i / steps) * 100, jag(i, 1) * 7));
  for (let i = 1; i < 4; i++) pts.push(pt(100 - jag(i, 2) * 1.2, i * 25));
  for (let i = steps; i >= 0; i--)
    pts.push(pt((i / steps) * 100, 100 - jag(i, 3) * 7));
  for (let i = 3; i > 0; i--) pts.push(pt(jag(i, 4) * 1.2, i * 25));
  return `polygon(${pts.join(", ")})`;
})();
