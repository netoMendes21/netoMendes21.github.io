import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import type { CatalogBike, CatalogContact } from "../types.ts";
import { BikeReveal } from "./BikeReveal.tsx";
import { CatalogModelContent, CatalogOfferPrice } from "./CatalogDetails.tsx";
import { IconClose, IconDelivery, IconInstagram, IconRight } from "./Icons.tsx";
import "./bike-gallery.css";

interface BikeGalleryProps {
  models: readonly CatalogBike[];
  contact: CatalogContact;
  money: Intl.NumberFormat;
  reduced: boolean;
}

export function BikeGallery({ models, contact, money, reduced }: BikeGalleryProps) {
  const promotion = contact.promotion;
  const [brand, setBrand] = useState<string | null>(null);
  const [preview, setPreview] = useState<CatalogBike | null>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previewTrigger = useRef<HTMLButtonElement>(null);
  const previewScroll = useRef(0);

  const brands = useMemo(() => {
    const groups = new Map<string, CatalogBike[]>();
    for (const model of models) {
      const group = groups.get(model.brand);
      if (group) group.push(model);
      else groups.set(model.brand, [model]);
    }
    return groups;
  }, [models]);

  const visibleModels = brand === null ? [...brands.values()].flat() : brands.get(brand) ?? [];

  useEffect(() => {
    if (window.location.hash === "#galeria") galleryRef.current?.scrollIntoView();
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!preview || !dialog || dialog.open) return;
    dialog.showModal();
    window.scrollTo({ top: previewScroll.current, behavior: "instant" });
  }, [preview]);

  const closePreview = () => {
    dialogRef.current?.close();
    setPreview(null);
    previewTrigger.current?.focus({ preventScroll: true });
    window.scrollTo({ top: previewScroll.current, behavior: "instant" });
  };

  return (
    <section
      className="bike-gallery"
      id="galeria"
      data-promotion={Boolean(contact.promotion) || undefined}
      ref={galleryRef}
      aria-labelledby="gallery-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "Escape") {
          event.stopPropagation();
        }
      }}
    >
      {promotion?.deliveryNotice && (
        <p className="bike-gallery-service">
          <span className="bike-gallery-service-track">
            {["original", "repeat"].map((item) => (
              <span key={item} className={`bike-gallery-service-item${item === "repeat" ? " bike-gallery-service-repeat" : ""}`} aria-hidden={item === "repeat" || undefined}>
                {promotion.deliveryImage ? (
                  <span className="bike-gallery-delivery-vehicle" aria-hidden="true" style={{ "--delivery-vehicle-image": `url("${promotion.deliveryImage}")` } as CSSProperties}>
                    <span className="bike-gallery-delivery-dust">
                      <span /><span /><span />
                    </span>
                    <img className="bike-gallery-service-image" src={promotion.deliveryImage} alt="" width={360} height={240} loading="lazy" decoding="async" />
                    <span className="bike-gallery-delivery-wheel bike-gallery-delivery-wheel-front"><span /></span>
                    <span className="bike-gallery-delivery-wheel bike-gallery-delivery-wheel-rear"><span /></span>
                  </span>
                ) : <IconDelivery />}
                <span>
                  {promotion.deliveryNotice}
                  {promotion.deliveryHighlight && <> <strong className="bike-gallery-service-highlight">{promotion.deliveryHighlight}</strong></>}
                </span>
              </span>
            ))}
          </span>
        </p>
      )}
      {contact.promotion ? (
        <header className="bike-gallery-campaign">
          <div className="bike-gallery-campaign-copy">
            <h2 id="gallery-title">{contact.promotion.heading} <em>{contact.promotion.emphasis}</em></h2>
            <p className="bike-gallery-campaign-note">{contact.promotion.notice}</p>
          </div>
          {contact.promotion.avatar && (
            <span className="bike-gallery-mascot-wrap">
              {contact.promotion.avatarSpeech && <span className="bike-gallery-mascot-speech">{contact.promotion.avatarSpeech}</span>}
              <img className="bike-gallery-mascot" src={contact.promotion.avatar} alt="Mascote ciclista" width={640} height={640} loading="lazy" decoding="async" />
            </span>
          )}
        </header>
      ) : <h2 id="gallery-title">Galeria de <em>bikes</em></h2>}
      <div className="bike-gallery-filters" role="group" aria-label="Filtrar por marca">
        {[null, ...brands.keys()].map((option) => (
          <button
            key={option ?? "all"}
            type="button"
            aria-pressed={brand === option}
            onClick={() => setBrand(option)}
          >
            {option ?? "Todas"}
            {brand === option && (
              <motion.span
                className="bike-gallery-underline"
                layoutId="bike-gallery-brand"
                aria-hidden="true"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visibleModels.length} {visibleModels.length === 1 ? "modelo" : "modelos"}{brand && ` de ${brand}`}
      </p>

      <ul className="bike-gallery-grid" role="list">
        {visibleModels.map((model, index) => (
          <motion.li
            key={model.id}
            layout={reduced ? false : "position"}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.32, delay: reduced ? 0 : (index % 3) * 0.05 }}
          >
            <button
              className="bike-gallery-card"
              type="button"
              aria-label={model.offer
                ? `Ver oferta de ${model.brand} ${model.name}, ${money.format(model.offer.salePrice)}, preço ilustrativo`
                : `Ver ficha técnica de ${model.brand} ${model.name}`}
              aria-haspopup="dialog"
              style={model.offer ? { "--catalog-model-highlight": model.palette.surface } as CSSProperties : undefined}
              onClick={(event) => {
                previewTrigger.current = event.currentTarget;
                previewScroll.current = window.scrollY;
                setPreview(model);
              }}
            >
              <span className="bike-gallery-photo">
                {model.offer && (
                  <span className="bike-gallery-discount">−{Math.round(100 * (1 - model.offer.salePrice / model.offer.originalPrice))}%</span>
                )}
                <BikeReveal reduced={reduced} />
                <img src={model.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="bike-gallery-model" style={{
                "--catalog-model-accent": model.palette.accent,
                "--catalog-model-highlight": model.palette.surface,
              } as CSSProperties}>{model.brand} <em>{model.name}</em></span>
              <span className="bike-gallery-category">{model.category}</span>
              {model.offer && (
                <span className="bike-gallery-offer">
                  <CatalogOfferPrice offer={model.offer} money={money} />
                  <span className="bike-gallery-offer-action">Ver oferta <IconRight /></span>
                </span>
              )}
            </button>
          </motion.li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="bike-gallery-dialog"
        aria-labelledby="gallery-catalog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closePreview();
        }}
      >
        {preview && (
          <>
            <button
              className="bike-gallery-close"
              type="button"
              aria-label="Fechar ficha técnica"
              onClick={closePreview}
            >
              <IconClose />
            </button>
            <div className="bike-gallery-preview">
              <div className="bike-gallery-preview-photo">
                <BikeReveal reduced={reduced} />
                <img src={preview.image} alt={`${preview.brand} ${preview.name}`} />
              </div>
              <div className="bike-gallery-preview-details">
                <CatalogModelContent
                  model={preview}
                  contact={contact}
                  money={money}
                  contactIcon={<IconInstagram />}
                  titleId="gallery-catalog-title"
                />
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
