import { motion } from "motion/react";
import { IconChevron, IconLeft, IconRight } from "./Icons.tsx";

interface ModelArrowProps {
  direction: "left" | "right";
  /** Usa a seta sem haste no lugar da seta comum. */
  chevron: boolean;
  reduced: boolean;
  onClick: () => void;
}

/** Botão que troca o modelo em destaque na vitrine. */
export function ModelArrow({ direction, chevron, reduced, onClick }: ModelArrowProps) {
  const Arrow = direction === "left" ? IconLeft : IconRight;

  return (
    <motion.button
      className="arrow"
      type="button"
      aria-label={direction === "left" ? "Modelo anterior" : "Próximo modelo"}
      onClick={onClick}
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.92 }}
    >
      {chevron ? <IconChevron direction={direction} /> : <Arrow />}
    </motion.button>
  );
}
