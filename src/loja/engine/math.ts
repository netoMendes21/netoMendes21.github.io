export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;

/** Módulo que funciona com números negativos e fracionários. */
export const wrap = (value: number, length: number) =>
  ((value % length) + length) % length;

// Curvas de animação (mesmas da versão original em HTML).
export const linear = (t: number) => t;
export const inOut3 = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
export const out3 = (t: number) => 1 - (1 - t) ** 3;
export const out4 = (t: number) => 1 - (1 - t) ** 4;
export const in2 = (t: number) => t * t * (1.25 - 0.25 * t);

/** cubic-bezier(.2, .7, .2, 1), usada na entrada do menu e dos controles. */
export function chromeEntrance(progress: number) {
  if (progress === 0 || progress === 1) return progress;
  let lower = 0;
  let upper = 1;
  for (let i = 0; i < 12; i++) {
    const t = (lower + upper) / 2;
    const x = 0.6 * t * (1 - t) + t ** 3;
    if (x < progress) lower = t;
    else upper = t;
  }
  const t = (lower + upper) / 2;
  return 2.1 * t * (1 - t) ** 2 + 3 * t ** 2 * (1 - t) + t ** 3;
}
