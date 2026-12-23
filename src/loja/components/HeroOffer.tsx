import { useEffect, useRef } from "react";
import { animate } from "motion/react";
import type { CatalogBike } from "../types.ts";

/** Oferta do modelo em destaque: o preço cai do valor antigo até o promocional. */
export function HeroOffer({
  model,
  money,
  reduced,
  hidden,
}: {
  model: CatalogBike;
  money: Intl.NumberFormat;
  reduced: boolean;
  hidden: boolean;
}) {
  const priceRef = useRef<HTMLElement>(null);
  const offer = model.offer;

  useEffect(() => {
    const price = priceRef.current;
    if (!price || !offer) return;
    const write = (value: number) => {
      price.textContent = money.format(value);
    };
    if (reduced) {
      write(offer.salePrice);
      return;
    }
    write(offer.originalPrice);
    const countdown = animate(offer.originalPrice, offer.salePrice, {
      duration: 0.8,
      delay: 0.3,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (value) => write(Math.round(value)),
    });
    return () => countdown.stop();
  }, [model.id, money, offer, reduced]);

  if (!offer) return null;

  return (
    <p className="hero-offer" data-hidden={hidden || undefined}>
      <span className="sr-only">
        De {money.format(offer.originalPrice)} por {money.format(offer.salePrice)}
      </span>
      <span className="hero-offer-old" key={model.id} aria-hidden="true">
        {money.format(offer.originalPrice)}
      </span>
      <strong ref={priceRef} aria-hidden="true">
        {money.format(offer.salePrice)}
      </strong>
    </p>
  );
}
