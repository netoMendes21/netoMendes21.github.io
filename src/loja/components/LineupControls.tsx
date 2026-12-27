import type { Ref } from "react";
import { motion } from "motion/react";
import type { Showcase } from "../types.ts";
import { ModelArrow } from "./ModelArrow.tsx";
import { IconRight } from "./Icons.tsx";

interface LineupControlsProps {
  ref: Ref<HTMLDivElement>;
  /** Sem valor: loja com configurador, que não tem ficha técnica. */
  showcase?: Showcase;
  models: readonly { id: string; label: string }[];
  activeIndex: number;
  inert: boolean;
  reduced: boolean;
  onStep: (delta: 1 | -1) => void;
  onSelect: (index: number) => void;
  onShowDetails: () => void;
}

/** Setas, contador e pontos que trocam o modelo em destaque. */
export function LineupControls({
  ref,
  showcase,
  models,
  activeIndex,
  inert,
  reduced,
  onStep,
  onSelect,
  onShowDetails,
}: LineupControlsProps) {
  const arrowsAround = showcase === "gallery" || showcase === "rolling";
  const arrow = (direction: "left" | "right") => (
    <ModelArrow
      direction={direction}
      chevron={showcase === "rolling"}
      reduced={reduced}
      onClick={() => onStep(direction === "left" ? -1 : 1)}
    />
  );

  return (
    <div className="lineup-controls" ref={ref} aria-label="Navegação entre modelos" inert={inert}>
      {showcase === "simple" && (
        <button
          className="lineup-details"
          type="button"
          aria-controls="configuration"
          onClick={onShowDetails}
        >
          Ver ficha técnica
          <IconRight />
        </button>
      )}
      {arrowsAround ? (
        arrow("left")
      ) : (
        <div className="counter">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="counter-total"> / {String(models.length).padStart(2, "0")}</span>
        </div>
      )}
      <div className="dots" role="group" aria-label="Escolher modelo">
        {models.map(({ id, label }, index) => (
          <button
            key={id}
            type="button"
            className="dot"
            aria-label={label}
            aria-current={index === activeIndex}
            onClick={() => onSelect(index)}
          >
            {index === activeIndex && (
              <motion.span
                className="dot-active"
                layoutId="dot-active"
                transition={
                  reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            )}
          </button>
        ))}
      </div>
      {arrowsAround ? (
        arrow("right")
      ) : (
        <div className="arrows">
          {arrow("left")}
          {arrow("right")}
        </div>
      )}
    </div>
  );
}
