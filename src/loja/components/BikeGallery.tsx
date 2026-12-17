import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import type { CatalogBike, CatalogContact } from "../types.ts";
import { BikeReveal } from "./BikeReveal.tsx";
import { CatalogModelContent } from "./CatalogDetails.tsx";
import { IconClose, IconInstagram } from "./Icons.tsx";
import "./bike-gallery.css";

interface BikeGalleryProps {
  models: readonly CatalogBike[];
  contact: CatalogContact;
  reduced: boolean;
}

export function BikeGallery({ models, contact, reduced }: BikeGalleryProps) {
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
      ref={galleryRef}
      aria-labelledby="gallery-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "Escape") {
          event.stopPropagation();
        }
      }}
    >
      <h2 id="gallery-title">Galeria de <em>bikes</em></h2>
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
              aria-label={`Ver ficha técnica de ${model.brand} ${model.name}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                previewTrigger.current = event.currentTarget;
                previewScroll.current = window.scrollY;
                setPreview(model);
              }}
            >
              <span className="bike-gallery-photo">
                <BikeReveal reduced={reduced} />
                <img src={model.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="bike-gallery-model" style={{
                "--catalog-model-accent": model.palette.accent,
                "--catalog-model-highlight": model.palette.surface,
              } as CSSProperties}>{model.brand} <em>{model.name}</em></span>
              <span className="bike-gallery-category">{model.category}</span>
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
