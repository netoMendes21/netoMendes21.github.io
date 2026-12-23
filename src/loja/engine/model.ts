import type { CSSProperties } from "react";
import type { ModelPalette } from "../types.ts";

/** Cores do modelo usadas nos destaques de título e de ficha. */
export function modelAccentStyle({ accent, surface }: ModelPalette) {
  return {
    "--catalog-model-accent": accent,
    "--catalog-model-highlight": surface,
  } as CSSProperties;
}
