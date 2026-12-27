import { motion } from "motion/react";
import type { CSSProperties, KeyboardEvent, Ref } from "react";
import type { ConfigurableStore } from "../types.ts";
import { openItemVariants } from "../engine/motion.ts";
import { IconCheck, IconLeft, PartIconSvg } from "./Icons.tsx";

interface ConfiguratorProps {
  config: ConfigurableStore;
  unit: number;
  reduced: boolean;
  activePart: number;
  selections: number[];
  /** Posição destes itens na sequência escalonada (depois dos textos do painel). */
  firstIndex: number;
  inert: boolean;
  backRef: Ref<HTMLButtonElement>;
  onBack: () => void;
  onChoosePart: (index: number) => void;
  onSelect: (part: number, choice: number) => void;
}

export function Configurator({
  config,
  unit,
  reduced,
  activePart,
  selections,
  firstIndex,
  inert,
  backRef,
  onBack,
  onChoosePart,
  onSelect,
}: ConfiguratorProps) {
  const { parts, copy } = config;
  const part = parts[activePart];
  const variants = (offset: number) =>
    openItemVariants("x", 40 * unit, firstIndex + offset, reduced);

  function handleTabsKey(event: KeyboardEvent<HTMLDivElement>) {
    const next: Record<string, number> = {
      ArrowLeft: activePart - 1,
      ArrowRight: activePart + 1,
      Home: 0,
      End: parts.length - 1,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    const index = (next[event.key] + parts.length) % parts.length;
    onChoosePart(index);
    document.getElementById(`part-${parts[index].id}`)?.focus();
  }

  return (
    <section id="configuration" aria-labelledby="configure-title" inert={inert}>
      <motion.button
        ref={backRef}
        className="back"
        type="button"
        onClick={onBack}
        variants={variants(0)}
      >
        <IconLeft />
        {copy.back}
      </motion.button>

      <motion.h2 className="configure-title" id="configure-title" variants={variants(1)}>
        {copy.configureTitle} <em>{copy.configureTitleEm}</em>
      </motion.h2>

      <motion.div
        className="tabs"
        role="tablist"
        aria-label="Peças da bike"
        onKeyDown={handleTabsKey}
        variants={variants(4)}
      >
        {parts.map((item, index) => {
          const selected = index === activePart;
          return (
            <button
              key={item.id}
              id={`part-${item.id}`}
              className="tab"
              type="button"
              role="tab"
              aria-label={item.label}
              aria-selected={selected}
              aria-controls="part-options"
              tabIndex={selected ? 0 : -1}
              onClick={() => onChoosePart(index)}
            >
              {selected && (
                <motion.span
                  className="tab-indicator"
                  layoutId="tab-indicator"
                  transition={
                    reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
              <PartIconSvg icon={item.icon} />
            </button>
          );
        })}
      </motion.div>

      <motion.div
        className="options"
        role="tabpanel"
        id="part-options"
        aria-labelledby={`part-${part.id}`}
        variants={variants(5)}
      >
        <h3 id="option-heading">{part.label}</h3>
        <div className="option-grid" role="group" aria-labelledby="option-heading">
          {part.choices.map((choice, index) => {
            const pressed = selections[activePart] === index;
            return (
              <motion.button
                key={`${part.id}-${choice.name}`}
                className="option"
                type="button"
                aria-pressed={pressed}
                onClick={() => onSelect(activePart, index)}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : index * 0.04 }}
                whileHover={reduced ? undefined : { y: -3 }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
              >
                {pressed && (
                  <span className="option-check" aria-hidden="true">
                    <IconCheck />
                  </span>
                )}
                {choice.image ? (
                  <span className="option-image" aria-hidden="true">
                    <img src={choice.image} alt="" />
                  </span>
                ) : (
                  <span
                    className="swatch"
                    aria-hidden="true"
                    style={{ "--swatch": choice.color ?? "#ffffff" } as CSSProperties}
                  />
                )}
                <span>{choice.name}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
