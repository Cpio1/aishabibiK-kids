import type { CSSProperties } from "react";
import { shapes } from "@/lib/shapes";

type P = { className?: string; style?: CSSProperties; color?: string };
const base = "decor pointer-events-none absolute select-none";
const r2 = (n: number) => Math.round(n * 100) / 100;

const wedges = Array.from({ length: 10 }, (_, i) => {
  const a = (i * 36 * Math.PI) / 180;
  const p = (r: number, t: number) => `${r2(100 + r * Math.cos(a + t))} ${r2(100 + r * Math.sin(a + t))}`;
  return `M${p(14, 0)}L${p(74, -0.225)}A76 76 0 0 1 ${p(74, 0.225)}Z`;
});
const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);

/** Апельсиновая долька — главный знак сайта. С лучами превращается в солнце. */
export function OrangeSlice({ className = "", withRays, spin }: P & { withRays?: boolean; spin?: boolean }) {
  return (
    <svg viewBox={withRays ? "-40 -40 280 280" : "0 0 200 200"} aria-hidden="true" className={`decor pointer-events-none select-none ${className}`}>
      {withRays && (
        <g fill="#FFD65C">
          {rays.map((a, i) => (
            <path key={a} transform={`rotate(${a} 100 100)`} d={i % 2 ? "M94-8q6-20 12 0-6 8-12 0z" : "M92-9q8-34 16 0-8 9-16 0z"} />
          ))}
        </g>
      )}
      <circle cx="100" cy="100" r="98" fill="#FF861F" />
      <circle cx="100" cy="100" r="88" fill="#FFF3DC" />
      <g className={spin ? "spin-slow" : ""} style={{ transformOrigin: "100px 100px" }} fill="#FFA236" stroke="#FFA236" strokeWidth="8" strokeLinejoin="round">
        {wedges.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

export const Cloud = ({ className = "", color = "#fff" }: P) => (
  <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" className={`${base} ${className}`}>
    <path d={shapes.cloud} fill={color} />
  </svg>
);

export const Star = ({ className = "", color = "#FFD65C" }: P) => (
  <svg viewBox="0 0 1 1" aria-hidden="true" className={`${base} ${className}`}>
    <path d={shapes.star} fill={color} />
  </svg>
);

/** Цветок апельсинового дерева. */
export const Blossom = ({ className = "" }: P) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} transform={`rotate(${a} 50 50)`} d="M50 48C34 36 36 8 50 4c14 4 16 32 0 44z" fill="#fff" stroke="#FFD9A8" strokeWidth="2" />
    ))}
    <circle cx="50" cy="50" r="9" fill="#FFD65C" />
    <circle cx="50" cy="50" r="4" fill="#FF861F" />
  </svg>
);

export const Leaf = ({ className = "", color = "#7FA650" }: P) => (
  <svg viewBox="0 0 100 60" aria-hidden="true" className={`${base} ${className}`}>
    <path d="M2 32C22-6 74-4 98 24 78 62 28 66 2 32z" fill={color} />
    <path d="M8 32c24-6 52-8 80-7M36 29l10-14M56 27l10-12M40 30l12 14M60 27l11 11" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const RainbowArc = ({ className = "" }: P) => (
  <svg viewBox="0 0 200 108" aria-hidden="true" className={`${base} ${className}`} fill="none" strokeWidth="13" strokeLinecap="round">
    <path d="M14 100a86 86 0 0 1 172 0" stroke="#FF861F" />
    <path d="M31 100a69 69 0 0 1 138 0" stroke="#FFD65C" />
    <path d="M48 100a52 52 0 0 1 104 0" stroke="#A9C978" />
    <path d="M65 100a35 35 0 0 1 70 0" stroke="#FFB347" />
  </svg>
);

/** Спираль апельсиновой кожуры. */
export const Peel = ({ className = "", color = "#FF861F" }: P) => (
  <svg viewBox="0 0 120 90" aria-hidden="true" className={`${base} ${className}`} fill="none" strokeLinecap="round">
    <path d="M10 20c30-22 84-14 82 14S30 62 34 44s48-18 62 6-22 34-40 30" stroke={color} strokeWidth="11" />
    <path d="M12 23c30-20 78-12 77 11S36 58 39 46s42-14 54 6" stroke="#FFF3DC" strokeWidth="3" />
  </svg>
);

export const PaperPlane = ({ className = "" }: P) => (
  <svg viewBox="0 0 220 110" aria-hidden="true" className={`${base} ${className}`} fill="none">
    <path d="M4 96c40 14 62-14 44-30s-34 12-8 22 62-6 92-34" stroke="#FF861F" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <path d="M214 8L138 40l24 12z" fill="#fff" />
    <path d="M214 8l-52 44 4 28 16-18z" fill="#FFD9A8" />
    <path d="M214 8l-32 54 22 12z" fill="#fff" />
    <path d="M214 8L138 40l24 12 4 28 16-18 22 12z" stroke="#753E20" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

type Edge = "hills" | "scallop" | "wave" | "puffs" | "paper" | "dunes";
const arcs = (n: number, hs: number[]) => {
  const w = 1440 / n;
  let d = "M0 61";
  for (let i = 0; i < n; i++) {
    const h = hs[i % hs.length];
    d += `L${r2(i * w)} 58C${r2(i * w + w * 0.04)} ${58 - h} ${r2((i + 1) * w - w * 0.04)} ${58 - h} ${r2((i + 1) * w)} 58`;
  }
  return `${d}L1440 61Z`;
};
const edges: Record<Edge, string> = {
  hills: "M0 61V34C180-8 330 8 520 36s330 18 500-12 300-20 420 14v23z",
  wave: "M0 61V30c90-34 150-34 240 0s150 34 240 0 150-34 240 0 150 34 240 0 150-34 240 0 150 34 240 0v31z",
  dunes: "M0 61V50C260 46 420 4 640 8s260 44 420 40S1330 14 1440 18v43z",
  scallop: arcs(24, [44]),
  puffs: arcs(13, [46, 72, 58, 76, 50]),
  paper: "M0 61V26l70 12 64-18 92 20 60-14 110 12 72-22 96 24 88-16 70 12 98-20 84 22 92-18 76 14 90-22 84 24 70-12 64 10 60-14v37z",
};

/** Переход между разделами: новый раздел «наползает» на предыдущий своим контуром. */
export const Divider = ({ edge, color, className = "h-8 desk:h-11" }: { edge: Edge; color: string; className?: string }) => (
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className={`decor pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] z-[2] w-full ${className}`}>
    <path d={edges[edge]} fill={color} />
  </svg>
);

/** Капли, стекающие из предыдущего раздела. */
export const Drips = ({ color, className = "h-7 desk:h-10" }: { color: string; className?: string }) => (
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className={`decor pointer-events-none absolute inset-x-0 -top-px z-0 w-full ${className}`}>
    <path
      fill={color}
      d="M0 0h1440v30c-10 22-34 22-42 0-6-14-40-14-46 2-8 34-40 34-48 0-6-18-60-20-70-4-10 12-32 12-40 0-14-16-70-12-78 6-8 26-38 26-46 0-8-22-90-22-104-6-8 10-26 10-36 0-20-16-120-16-140 0-10 12-30 12-40-2-12-18-70-18-80 2-8 32-42 32-50 0-8-20-80-20-92-4-8 14-32 14-42 0-14-16-86-14-94 6-10 30-42 30-50-2-8-18-56-18-66-2-8 18-36 18-46 0C78 14 50 14 42 30 32 50 10 50 0 34z"
    />
  </svg>
);
