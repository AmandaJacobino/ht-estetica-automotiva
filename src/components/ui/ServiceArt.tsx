import type { ReactNode } from 'react';

export type ArtKind = 'polishing' | 'dent' | 'headlight' | 'full-wash' | 'basic-wash';

type Point = [number, number];

const line = (points: Point[], opacity: number, width = 1.6, key?: string | number) => (
  <path
    key={key}
    d={`M${points.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join('L')}`}
    stroke="currentColor"
    strokeOpacity={opacity.toFixed(2)}
    strokeWidth={width}
  />
);

const range = (start: number, end: number, step = 1) =>
  Array.from({ length: Math.ceil((end - start) / step) }, (_, i) => start + i * step);

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** Stable pseudo random number in [min, max], so the drawing is the same on every render */
const noise = (seed: number, min: number, max: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return min + Math.floor((value - Math.floor(value)) * (max - min + 1));
};

function polishing(): ReactNode {
  const spans: [number, number, number][] = [
    [-75, -28, 1],
    [105, 152, 1],
    [-25, 60, 0.28],
    [155, 245, 0.28],
  ];
  return range(0, 30).flatMap((i) => {
    const r = 12 + i * 8.5;
    const at = (a: number) => `${(270 + r * Math.cos(radians(a))).toFixed(0)} ${(150 + r * Math.sin(radians(a))).toFixed(0)}`;
    return spans.map(([from, to, opacity], j) => (
      <path
        key={`${i}-${j}`}
        d={`M${at(from + Math.sin(i * 0.9) * 7)}A${r.toFixed(0)} ${r.toFixed(0)} 0 0 1 ${at(to + Math.cos(i * 0.7) * 7)}`}
        stroke="currentColor"
        strokeOpacity={opacity}
        strokeWidth={opacity === 1 ? 3 : 1.4}
      />
    ));
  });
}

function dent(): ReactNode {
  return range(0, 19).map((j) => {
    const y = 18 + j * 15;
    const points = range(-10, 411, 10).map((x): Point => {
      const distance = ((x - 235) / 62) ** 2 + ((y - 150) / 52) ** 2;
      return [x, y + 46 * Math.exp(-distance) * (y < 150 ? 1 : 0.55)];
    });
    return line(points, 0.35 + 0.65 * Math.exp(-(((y - 150) / 70) ** 2)), 1.6, j);
  });
}

function headlight(): ReactNode {
  return [
    ...range(0, 11).map((i) => (
      <ellipse key={`e${i}`} cx={150 + i * 3} cy="150" rx={112 - i * 10} ry={(92 - i * 8.2).toFixed(0)} stroke="currentColor" strokeOpacity={(0.35 + i * 0.06).toFixed(2)} strokeWidth="1.6" />
    )),
    ...range(-9, 10).map((i) =>
      line([[262 - Math.abs(i) * 5, 150 + i * 9], [420, 150 + i * 19]], 0.95 - Math.abs(i) * 0.08, 1.6, `r${i}`),
    ),
  ];
}

const hood = (u: number) => 95 * (1 - Math.abs(u) ** 2.6);

function fullWash(): ReactNode {
  return [
    ...range(0, 34).map((i) => {
      const x = -6 + i * 12.5;
      const u = (x - 205) / 165;
      const inside = Math.abs(u) < 1;
      const top = inside ? 205 - hood(u) : 300;
      return [
        line([[x, noise(i + 1, -10, 70)], [x, top - 8]], inside ? 0.85 : 0.4, 1.6, `j${i}`),
        inside && (
          <circle key={`d${i}`} cx={(x + noise(i + 40, -5, 5)).toFixed(0)} cy={(top - 16 - noise(i + 80, 0, 16)).toFixed(0)} r="2.4" fill="currentColor" />
        ),
      ];
    }),
    ...range(0, 7).map((q) =>
      line(range(-20, 21).map((u): Point => [205 + (165 * u) / 20, 205 + q * 13 - hood(u / 20)]), 1 - q * 0.13, 1.6, `h${q}`),
    ),
  ];
}

function basicWash(): ReactNode {
  const center = (r: number, a: number): Point => [235 + r * Math.cos(a), 150 + r * Math.sin(a)];
  return [
    ...[120, 112, 104, 84, 78, 24, 18].map((r) => (
      <circle key={r} cx="235" cy="150" r={r} stroke="currentColor" strokeOpacity=".85" strokeWidth="1.7" />
    )),
    ...range(0, 60)
      .filter((i) => i % 12 < 6)
      .map((i) => line([center(25, radians(i * 6 - ((i % 12) - 2.5) * 4)), center(77, radians(i * 6))], 0.9, 1.4, `s${i}`)),
    ...range(0, 72).map((i) =>
      line([center(113, radians(i * 5)), center(119, radians(i * 5) + 0.04)], 0.7, 1.3, `t${i}`),
    ),
  ];
}

const DRAWINGS: Record<ArtKind, { draw: () => ReactNode; fit: 'slice' | 'meet' }> = {
  polishing: { draw: polishing, fit: 'slice' },
  dent: { draw: dent, fit: 'slice' },
  headlight: { draw: headlight, fit: 'meet' },
  'full-wash': { draw: fullWash, fit: 'slice' },
  'basic-wash': { draw: basicWash, fit: 'meet' },
};

/** Decorative animated line drawing shown on each service card */
export function ServiceArt({ kind }: { kind: ArtKind }) {
  const { draw, fit } = DRAWINGS[kind];
  return (
    <svg className={`art art-${kind}`} viewBox="0 0 400 300" preserveAspectRatio={`xMidYMid ${fit}`} fill="none" strokeLinecap="round" aria-hidden="true">
      {draw()}
    </svg>
  );
}
