import { motion } from "motion/react";

interface FilterTabsProps<Value extends string | null> {
  /** Identifica o grupo: o sublinhado desliza só entre os botões dele. */
  id: string;
  label: string;
  options: readonly Value[];
  value: Value;
  onChange: (value: Value) => void;
  /** Texto do botão da opção nula, que mostra tudo. */
  allLabel?: string;
  reduced: boolean;
}

/** Botões de filtro com o sublinhado que desliza até a opção escolhida. */
export function FilterTabs<Value extends string | null>({
  id,
  label,
  options,
  value,
  onChange,
  allLabel,
  reduced,
}: FilterTabsProps<Value>) {
  return (
    <div className="bike-gallery-filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option ?? "all"}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option ?? allLabel}
          {value === option && (
            <motion.span
              className="bike-gallery-underline"
              layoutId={id}
              aria-hidden="true"
              transition={
                reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }
              }
            />
          )}
        </button>
      ))}
    </div>
  );
}
