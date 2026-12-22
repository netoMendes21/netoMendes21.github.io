import { motion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode, Ref } from "react";
import type { CatalogBike, CatalogContact } from "../types.ts";
import { openItemVariants } from "./Configurator.tsx";
import { whatsappPriceLink } from "../engine/whatsapp.ts";
import { IconLeft, IconRight, IconWhatsApp } from "./Icons.tsx";
import "./catalog.css";

interface CatalogModelProps {
  model: CatalogBike;
  contact: CatalogContact;
  money: Intl.NumberFormat;
  contactIcon?: ReactNode;
}

interface CatalogDetailsProps extends CatalogModelProps {
  backLabel: string;
  backRef: Ref<HTMLButtonElement>;
  onBack: () => void;
  unit: number;
  reduced: boolean;
  inert: boolean;
}

export function CatalogDetails({
  model, contact, money, contactIcon, backLabel, backRef, onBack, unit, reduced, inert,
}: CatalogDetailsProps) {
  const variants = (item: number) => openItemVariants("y", 18 * unit, 2 + item, reduced);

  return (
    <section className="catalog-details" id="configuration" aria-labelledby="catalog-title" inert={inert}>
      <div className="catalog-sheet">
        <motion.button ref={backRef} className="back" type="button" onClick={onBack} variants={variants(0)}>
          <IconLeft />
          {backLabel}
        </motion.button>
        <CatalogModelContent
          model={model}
          contact={contact}
          money={money}
          contactIcon={contactIcon}
          titleId="catalog-title"
          variants={variants}
        />
      </div>
    </section>
  );
}

export function CatalogOfferPrice({ offer, money }: { offer: NonNullable<CatalogBike["offer"]>; money: Intl.NumberFormat }) {
  return (
    <span className="catalog-offer-price">
      <s aria-label={`Preço anterior: ${money.format(offer.originalPrice)}`}>{money.format(offer.originalPrice)}</s>
      <strong aria-label={`Preço promocional: ${money.format(offer.salePrice)}`}>{money.format(offer.salePrice)}</strong>
    </span>
  );
}

export function CatalogModelContent({ model, contact, money, contactIcon, titleId, variants }: CatalogModelProps & {
  titleId: string;
  variants?: (item: number) => Variants;
}) {
  const whatsapp = contact.information?.whatsappUrl;

  return (
    <>
      <motion.header
        className="catalog-heading"
        style={{
          "--catalog-model-accent": model.palette.accent,
          "--catalog-model-highlight": model.palette.surface,
        } as CSSProperties}
        variants={variants?.(1)}
      >
        <p>{model.category}</p>
        <h2 id={titleId}>{model.brand} <em>{model.name}</em></h2>
      </motion.header>
      {model.offer && (
        <motion.div className="catalog-offer-details" variants={variants?.(2)}>
          <CatalogOfferPrice offer={model.offer} money={money} />
          {contact.promotion && <p className="catalog-offer-notice">{contact.promotion.notice}</p>}
        </motion.div>
      )}
      <motion.p className="catalog-description" variants={variants?.(2)}>{model.description}</motion.p>
      <motion.dl className="catalog-specs" aria-label="Características do modelo" variants={variants?.(3)}>
        {model.specs.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </motion.dl>
      <motion.div className="catalog-contact" variants={variants?.(4)}>
        <div className="catalog-contact-links">
          {whatsapp && (
            <a className="catalog-cta" href={whatsappPriceLink(whatsapp, model, contact.promotion ? money : undefined)} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp />
              {model.offer ? "Consultar oferta no WhatsApp" : "Consultar no WhatsApp"}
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
    </>
  );
}
