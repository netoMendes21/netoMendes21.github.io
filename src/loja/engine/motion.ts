import type { Variants } from "motion/react";

const ITEM_DELAY = 0.38;
const ITEM_STAGGER = 0.055;
const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

/** Entrada escalonada dos itens do painel aberto. */
export function openItemVariants(
  axis: "x" | "y",
  distance: number,
  index: number,
  reduced: boolean,
): Variants {
  const shift = (value: number) => (axis === "x" ? { x: value } : { y: value });
  return {
    hidden: { opacity: 0, ...shift(distance) },
    shown: {
      opacity: 1,
      ...shift(0),
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.6, ease: EASE_OUT, delay: ITEM_DELAY + index * ITEM_STAGGER },
    },
    leaving: {
      opacity: 0,
      ...shift(distance),
      transition: { duration: reduced ? 0 : 0.25, ease: "linear" },
    },
  };
}
