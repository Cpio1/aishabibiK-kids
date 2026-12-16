/**
 * Геометрия фигурных рамок. Каждая форма задана в полярных координатах и приведена
 * к квадрату 0…1, поэтому один и тот же контур служит и маской фото (clipPath),
 * и цветной подложкой (SVG path).
 */
const TAU = Math.PI * 2;
type Pt = [number, number];

function normalize(points: Pt[]): string {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const w = Math.max(...xs) - x0;
  const h = Math.max(...ys) - y0;
  return `M${points.map(([x, y]) => `${((x - x0) / w).toFixed(4)} ${((y - y0) / h).toFixed(4)}`).join("L")}Z`;
}

const polar = (r: (a: number) => number, n = 160): string =>
  normalize(Array.from({ length: n }, (_, i): Pt => {
    const a = (i / n) * TAU;
    return [Math.cos(a) * r(a), Math.sin(a) * r(a)];
  }));

/** Мягкое пятно: сумма нескольких волн. */
const blob = (...waves: [number, number, number][]) =>
  polar((a) => 1 + waves.reduce((s, [k, amp, ph]) => s + amp * Math.cos(k * a + ph), 0));

/** Цветок / фестончатый круг. */
const scallop = (petals: number, depth: number, turn = 0) =>
  polar((a) => 1 - depth + depth * Math.abs(Math.cos((petals * (a + turn)) / 2)), petals * 24);

/** Облако: внешний контур нескольких кругов, видимых из центра. */
const cloud = (circles: [number, number, number][]) =>
  polar((a) => {
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let far = 0;
    for (const [cx, cy, r] of circles) {
      const b = cx * dx + cy * dy;
      const d = b * b - (cx * cx + cy * cy - r * r);
      if (d >= 0) far = Math.max(far, b + Math.sqrt(d));
    }
    return far;
  }, 240);

/** Скруглённая звезда. */
const star = (points: number, inner: number) =>
  polar((a) => {
    const t = (Math.cos(points * (a + Math.PI / 2)) + 1) / 2;
    return inner + (1 - inner) * Math.pow(t, 1.25);
  }, 200);

/** Капля: острый хвост сверху справа. */
const drop = (): string =>
  polar((a) => {
    const d = Math.atan2(Math.sin(a + Math.PI / 4), Math.cos(a + Math.PI / 4));
    return 1 + 0.42 * Math.exp(-(d * d) / 0.11);
  });

/** Яйцо: сверху уже, снизу шире. */
const egg = (): string =>
  normalize(Array.from({ length: 140 }, (_, i): Pt => {
    const a = (i / 140) * TAU;
    const y = Math.sin(a);
    return [Math.cos(a) * (1 + 0.17 * y) , y * 1.22];
  }));

/** Лист: две дуги и два заострённых кончика. */
const leaf = (): string =>
  polar((a) => {
    const t = Math.abs(Math.cos(a - Math.PI / 4));
    return 0.82 + 0.42 * Math.pow(t, 7);
  });

/** Речевое облачко: мягкий овал с хвостиком слева внизу. */
const bubble = (): string =>
  polar((a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    const oval = Math.pow(Math.pow(Math.abs(c), 3) + Math.pow(Math.abs(s), 3), -1 / 3);
    const d = a - Math.PI * 0.72;
    return oval + 0.34 * Math.exp(-(d * d) / 0.012);
  }, 260);

/** Мягкий щит-апельсин: почти прямоугольник с волнистым краем. */
const puddle = (): string =>
  polar((a) => {
    const c = Math.abs(Math.cos(a));
    const s = Math.abs(Math.sin(a));
    const box = Math.pow(Math.pow(c, 4) + Math.pow(s, 4), -1 / 4);
    return box + 0.022 * Math.cos(11 * a) + 0.03 * Math.cos(3 * a + 1);
  }, 260);

/** Сцена: широкая фигура с пятью мягкими волнами, внутри которой помещается текст. */
const stage = (): string =>
  polar((a) => {
    const c = Math.abs(Math.cos(a));
    const s = Math.abs(Math.sin(a));
    const box = Math.pow(Math.pow(c, 3.2) + Math.pow(s, 3.2), -1 / 3.2);
    return box * (1 + 0.035 * Math.cos(6 * a + 0.8) + 0.03 * Math.cos(2 * a - 0.9));
  }, 260);

/** Рамка карты: почти прямая, чтобы не срезать кнопки масштаба. */
const frame = (): string =>
  polar((a) => {
    const c = Math.abs(Math.cos(a));
    const s = Math.abs(Math.sin(a));
    return Math.pow(Math.pow(c, 6.5) + Math.pow(s, 6.5), -1 / 6.5) * (1 + 0.012 * Math.cos(9 * a + 0.6) + 0.012 * Math.cos(4 * a));
  }, 300);

export const shapes = {
  blobA: blob([2, 0.1, 0.6], [3, 0.08, 1.9], [5, 0.02, 0.4]),
  blobB: blob([2, 0.07, 2.4], [3, 0.1, 0.3], [4, 0.04, 1.2]),
  blobC: blob([3, 0.07, 3.4], [4, 0.06, 0.2], [2, 0.05, 1.1]),
  flower: scallop(9, 0.13),
  blossom: scallop(5, 0.26, 0.31),
  cookie: scallop(14, 0.075),
  cloud: cloud([[-0.95, 0.22, 0.62], [-0.35, -0.3, 0.74], [0.42, -0.2, 0.7], [1, 0.2, 0.6], [0.35, 0.36, 0.55], [-0.4, 0.38, 0.55]]),
  puff: cloud([[-0.7, -0.35, 0.55], [0, -0.55, 0.58], [0.7, -0.35, 0.55], [0.85, 0.35, 0.5], [0.15, 0.6, 0.55], [-0.6, 0.5, 0.56], [-0.95, 0.1, 0.45]]),
  star: star(5, 0.66),
  sun: star(12, 0.84),
  drop: drop(),
  egg: egg(),
  leaf: leaf(),
  bubble: bubble(),
  puddle: puddle(),
  stage: stage(),
  frame: frame(),
} as const;

export type ShapeName = keyof typeof shapes;
