import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { CatalogBike, CatalogBikeColor, CatalogContact } from "../types.ts";
import { modelAccentStyle } from "../engine/model.ts";
import { BikeReveal } from "./BikeReveal.tsx";
import { BikeRide } from "./BikeRide.tsx";
import { CatalogModelContent, CatalogOfferPrice } from "./CatalogDetails.tsx";
import { DeliveryScene } from "./DeliveryScene.tsx";
import { IconChevron, IconClose, IconInstagram, IconRight } from "./Icons.tsx";
import "./bike-gallery.css";

interface BikeGalleryProps {
  models: readonly CatalogBike[];
  contact: CatalogContact;
  money: Intl.NumberFormat;
  reduced: boolean;
}

interface GalleryBikeImageProps {
  image: string;
  color?: CatalogBikeColor;
  alt: string;
  lazy?: boolean;
  direction?: 1 | -1;
  ready?: boolean;
  delay?: number;
  nudged?: boolean;
  reduced: boolean;
}

function GalleryBikeImage({
  image,
  color,
  alt,
  lazy,
  direction = 1,
  ready = true,
  delay,
  nudged,
  reduced,
}: GalleryBikeImageProps) {
  if (!color?.photoFrame) {
    return (
      <img
        src={image}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
        decoding={lazy ? "async" : undefined}
      />
    );
  }
  return (
    <BikeRide
      color={color}
      alt={alt}
      lazy={lazy}
      direction={direction}
      ready={ready}
      delay={delay}
      nudged={nudged}
      reduced={reduced}
    />
  );
}

interface ColorControlsProps {
  bikeName: string;
  onChange: (direction: 1 | -1) => void;
}

/** Setas que alternam as cores do modelo, no cartão e na ficha expandida. */
function ColorControls({ bikeName, onChange }: ColorControlsProps) {
  return (
    <div className="bike-gallery-color-controls" role="group" aria-label={`Cores de ${bikeName}`}>
      <button type="button" aria-label={`Cor anterior de ${bikeName}`} onClick={() => onChange(-1)}>
        <IconChevron direction="left" />
      </button>
      <button type="button" aria-label={`Próxima cor de ${bikeName}`} onClick={() => onChange(1)}>
        <IconChevron direction="right" />
      </button>
    </div>
  );
}

export function BikeGallery({ models, contact, money, reduced }: BikeGalleryProps) {
  const promotion = contact.promotion;
  const [brand, setBrand] = useState<string | null>(null);
  const [colorIndexes, setColorIndexes] = useState<Record<string, number>>({});
  const [colorDirection, setColorDirection] = useState<1 | -1>(1);
  const [seenModels, setSeenModels] = useState<ReadonlySet<string>>(() => new Set());
  const [focusedModel, setFocusedModel] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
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

  const visibleModels = brand === null ? [...brands.values()].flat() : (brands.get(brand) ?? []);
  /** Modelo com a foto e o nome da cor escolhida, a mesma no cartão e na ficha. */
  const withSelectedColor = (baseModel: CatalogBike) => {
    const colorIndex = colorIndexes[baseModel.id] ?? 0;
    const color = baseModel.colors?.[colorIndex];
    const model: CatalogBike = color
      ? { ...baseModel, image: color.image, color: color.name }
      : baseModel;
    return { model, color, colorIndex };
  };
  const previewBase = models.find(({ id }) => id === previewId);
  const preview = previewBase && withSelectedColor(previewBase);
  const previewHasColors = (previewBase?.colors?.length ?? 0) > 1;
  const changeColor = (model: CatalogBike, direction: -1 | 1) => {
    const count = model.colors?.length ?? 0;
    if (count < 2) return;
    setColorDirection(direction);
    setColorIndexes((previous) => ({
      ...previous,
      [model.id]: ((previous[model.id] ?? 0) + direction + count) % count,
    }));
  };

  useEffect(() => {
    if (window.location.hash === "#galeria") galleryRef.current?.scrollIntoView();
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!previewId || !dialog || dialog.open) return;
    dialog.showModal();
    window.scrollTo({ top: previewScroll.current, behavior: "instant" });
  }, [previewId]);

  const closePreview = async () => {
    const dialog = dialogRef.current;
    if (promotion && !reduced && dialog?.open) {
      if (dialog.hasAttribute("data-closing")) return;
      dialog.setAttribute("data-closing", "");
      await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
      dialog.removeAttribute("data-closing");
    }
    dialog?.close();
    setPreviewId(null);
    previewTrigger.current?.focus({ preventScroll: true });
    window.scrollTo({ top: previewScroll.current, behavior: "instant" });
  };

  return (
    <section
      className="bike-gallery"
      id="galeria"
      data-promotion={Boolean(promotion) || undefined}
      ref={galleryRef}
      aria-labelledby={
        promotion && contact.sections ? "bike-gallery-section-name gallery-title" : "gallery-title"
      }
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "Escape") {
          event.stopPropagation();
        }
      }}
    >
      {promotion?.deliveryNotice && (
        <DeliveryScene
          notice={promotion.deliveryNotice}
          highlight={promotion.deliveryHighlight}
          driver={promotion.deliveryDriver}
          reduced={reduced}
        />
      )}
      {promotion ? (
        <header className="bike-gallery-campaign">
          <div className="bike-gallery-campaign-copy">
            {contact.sections && (
              <p id="bike-gallery-section-name" className="bike-gallery-section-name">
                Bicicletas
              </p>
            )}
            <h2 id="gallery-title" data-reveal="heading">
              {promotion.heading} <em>{promotion.emphasis}</em>
            </h2>
            {contact.sections && (
              <p className="bike-gallery-section-description">
                Conheça os modelos disponíveis, confira as ofertas e consulte as fichas técnicas.
              </p>
            )}
          </div>
          {promotion.avatar && (
            <span className="bike-gallery-mascot-wrap" data-reveal="mascot">
              {promotion.avatarSpeech && (
                <span className="bike-gallery-mascot-speech">{promotion.avatarSpeech}</span>
              )}
              <img
                className="bike-gallery-mascot"
                src={promotion.avatar}
                alt="Zé, o ciclista mascote da loja"
                width={747}
                height={1149}
                loading="lazy"
                decoding="async"
              />
            </span>
          )}
        </header>
      ) : (
        <h2 id="gallery-title">
          Galeria de <em>bikes</em>
        </h2>
      )}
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
                transition={
                  reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }
                }
              />
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visibleModels.length} {visibleModels.length === 1 ? "modelo" : "modelos"}
        {brand && ` de ${brand}`}
      </p>

      <ul className="bike-gallery-grid" role="list">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleModels.map((baseModel, index) => {
            const colors = baseModel.colors ?? [];
            const { model, color, colorIndex } = withSelectedColor(baseModel);
            const { offer } = model;
            const name = `${model.brand} ${model.name}`;
            const nameWithColor = model.color ? `${name}, cor ${model.color}` : name;
            const seen = seenModels.has(model.id);
            return (
              <motion.li
                key={model.id}
                layout={reduced ? false : "position"}
                layoutDependency={colors.length > 1 ? brand : undefined}
                data-seen={seen || undefined}
                onViewportEnter={() =>
                  setSeenModels((current) =>
                    current.has(model.id) ? current : new Set(current).add(model.id),
                  )
                }
                exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.16 } }}
                initial={reduced || promotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: promotion ? 0.3 : 0.12 }}
                transition={{
                  duration: reduced ? 0 : 0.32,
                  delay: reduced ? 0 : (index % 3) * 0.05,
                }}
              >
                <div className="bike-gallery-color-card">
                  <button
                    className="bike-gallery-card"
                    type="button"
                    aria-label={
                      offer
                        ? `Ver oferta de ${nameWithColor}, ${money.format(offer.salePrice)}`
                        : `Ver ficha técnica de ${nameWithColor}`
                    }
                    aria-haspopup="dialog"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setFocusedModel(model.id);
                    }}
                    onPointerLeave={() => setFocusedModel(null)}
                    style={
                      offer
                        ? ({ "--catalog-model-highlight": model.palette.surface } as CSSProperties)
                        : undefined
                    }
                    onClick={(event) => {
                      previewTrigger.current = event.currentTarget;
                      previewScroll.current = window.scrollY;
                      setPreviewId(model.id);
                    }}
                  >
                    <span
                      className="bike-gallery-photo"
                      data-color-options={colors.length > 1 || undefined}
                    >
                      {offer && (
                        <span className="bike-gallery-discount">
                          −{Math.round(100 * (1 - offer.salePrice / offer.originalPrice))}%
                        </span>
                      )}
                      <BikeReveal reduced={reduced} />
                      <GalleryBikeImage
                        image={model.image}
                        color={color}
                        alt=""
                        lazy
                        direction={colorDirection}
                        ready={seen}
                        delay={(index % 3) * 0.12}
                        nudged={focusedModel === model.id}
                        reduced={reduced}
                      />
                    </span>
                    <span className="bike-gallery-model" style={modelAccentStyle(model.palette)}>
                      {model.brand} <em>{model.name}</em>
                    </span>
                    <span className="bike-gallery-category">{model.category}</span>
                    {model.color && (
                      <span
                        className="bike-gallery-color-label"
                        aria-live="polite"
                        aria-atomic="true"
                      >
                        <span>Cor</span> {model.color}
                        {colors.length > 1 && (
                          <span className="bike-gallery-color-count">
                            {colorIndex + 1}/{colors.length}
                          </span>
                        )}
                      </span>
                    )}
                    {offer && (
                      <span className="bike-gallery-offer">
                        <CatalogOfferPrice offer={offer} money={money} />
                        <span className="bike-gallery-offer-action">
                          Ver oferta <IconRight />
                        </span>
                      </span>
                    )}
                  </button>
                  {colors.length > 1 && (
                    <ColorControls
                      bikeName={name}
                      onChange={(direction) => changeColor(baseModel, direction)}
                    />
                  )}
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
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
              <div
                className="bike-gallery-preview-photo"
                data-color-options={previewHasColors || undefined}
              >
                <BikeReveal reduced={reduced} />
                <GalleryBikeImage
                  image={preview.model.image}
                  color={preview.color}
                  alt={`${preview.model.brand} ${preview.model.name}`}
                  direction={colorDirection}
                  delay={0.12}
                  reduced={reduced}
                />
                {previewHasColors && (
                  <ColorControls
                    bikeName={`${preview.model.brand} ${preview.model.name}`}
                    onChange={(direction) => changeColor(preview.model, direction)}
                  />
                )}
              </div>
              <div className="bike-gallery-preview-details">
                <CatalogModelContent
                  model={preview.model}
                  switchableColors={previewHasColors}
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
