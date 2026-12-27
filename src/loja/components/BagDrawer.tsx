import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { BikeModel, ConfigurableStore } from "../types.ts";
import type { BagItem } from "../hooks/useBag.ts";
import { IconClose, IconWhatsApp } from "./Icons.tsx";

interface BagDrawerProps {
  config: ConfigurableStore;
  items: BagItem[];
  money: Intl.NumberFormat;
  reduced: boolean;
  onRemove: (key: string) => void;
  onClose: () => void;
}

export function BagDrawer({ config, items, money, reduced, onRemove, onClose }: BagDrawerProps) {
  const { copy, models, lineName } = config;
  const lines = items
    .map((item) => ({ item, model: models.find(({ id }) => id === item.modelId) }))
    .filter((line): line is { item: BagItem; model: BikeModel } => Boolean(line.model));
  const total = lines.reduce((sum, { model }) => sum + model.price, 0);

  const checkoutUrl = config.whatsapp
    ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
        [
          `Olá, ${config.name}! Quero finalizar este pedido:`,
          "",
          ...lines.map(
            ({ item, model }, index) =>
              `${index + 1}. ${lineName} ${model.name} (${money.format(model.price)})\n   ${item.choices.join(" · ")}`,
          ),
          "",
          `${copy.total}: ${money.format(total)}`,
        ].join("\n"),
      )}`
    : undefined;

  return (
    <>
      <header className="drawer-header">
        <h2 id="bag-title">
          {copy.bag} <span className="drawer-count">({lines.length})</span>
        </h2>
        <button className="round-button" type="button" aria-label="Fechar sacola" onClick={onClose}>
          <IconClose />
        </button>
      </header>

      {lines.length === 0 ? (
        <p className="drawer-empty">{copy.emptyBag}</p>
      ) : (
        <ul className="drawer-list">
          <AnimatePresence initial={false}>
            {lines.map(({ item, model }) => (
              <motion.li
                key={item.key}
                layout={!reduced}
                className="drawer-item"
                style={{ "--item-tint": model.palette.tint } as CSSProperties}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40, transition: { duration: reduced ? 0 : 0.22 } }}
                transition={{ duration: reduced ? 0 : 0.35 }}
              >
                <span className="drawer-thumb" aria-hidden="true">
                  <img src={model.image} alt="" />
                </span>
                <span className="drawer-info">
                  <strong>
                    {lineName} {model.name}
                  </strong>
                  <small>{item.choices.join(" · ")}</small>
                </span>
                <span className="drawer-side">
                  <span className="drawer-price">{money.format(model.price)}</span>
                  <button
                    className="drawer-remove"
                    type="button"
                    onClick={() => onRemove(item.key)}
                    aria-label={`${copy.remove} ${lineName} ${model.name}`}
                  >
                    {copy.remove}
                  </button>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <footer className="drawer-footer">
        <div className="drawer-total">
          <span>{copy.total}</span>
          <strong>{money.format(total)}</strong>
        </div>
        {checkoutUrl && lines.length > 0 && (
          <a
            className="drawer-checkout"
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp />
            {copy.checkout}
          </a>
        )}
      </footer>
    </>
  );
}
