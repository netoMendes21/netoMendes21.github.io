import { motion } from "motion/react";
import type { ReactNode, Ref } from "react";
import type { CatalogBike, CatalogContact } from "../types.ts";
import { openItemVariants } from "./Configurator.tsx";
import { whatsappMessage } from "../engine/whatsapp.ts";
import { IconLeft, IconRight, IconWhatsApp } from "./Icons.tsx";
import "./catalog.css";

interface CatalogDetailsProps {
  model: CatalogBike;
  contact: CatalogContact;
  contactIcon?: ReactNode;
  backLabel: string;
  backRef: Ref<HTMLButtonElement>;
  onBack: () => void;
  unit: number;
  reduced: boolean;
  inert: boolean;
}

export function CatalogDetails({
  model, contact, contactIcon, backLabel, backRef, onBack, unit, reduced, inert,
}: CatalogDetailsProps) {
  const variants = (item: number) => openItemVariants("x", 28 * unit, 2 + item, reduced);
  const whatsapp = contact.information?.whatsappUrl;

  return (
    <section className="catalog-details" id="configuration" aria-labelledby="catalog-title" inert={inert}>
      <div className="catalog-sheet">
        <motion.button ref={backRef} className="back" type="button" onClick={onBack} variants={variants(0)}>
          <IconLeft />
          {backLabel}
        </motion.button>
        <motion.header className="catalog-heading" variants={variants(1)}>
          <p>{model.category}</p>
          <h2 id="catalog-title">{model.brand} <em>{model.name}</em></h2>
        </motion.header>
        <motion.p className="catalog-description" variants={variants(2)}>{model.description}</motion.p>
        <motion.dl className="catalog-specs" aria-label="Características do modelo" variants={variants(3)}>
          {model.specs.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </motion.dl>
        <motion.div className="catalog-contact" variants={variants(4)}>
          <div className="catalog-contact-links">
            {whatsapp && (
              <a className="catalog-cta" href={whatsappMessage(whatsapp, `Oi! Quero saber o preço da ${model.brand} ${model.name}.`)} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp />
                Consultar no WhatsApp
              </a>
            )}
            <a className={whatsapp ? "catalog-cta catalog-cta-secondary" : "catalog-cta"} href={contact.url} target="_blank" rel="noopener noreferrer">
              {contactIcon}
              {contact.label}
              {!contactIcon && <IconRight />}
            </a>
          </div>
          <p>Consulte preço, disponibilidade e medidas na loja.</p>
        </motion.div>
      </div>
    </section>
  );
}
