import { animate } from "motion/react";
import { clamp, in2, inOut3, lerp } from "./math.ts";

/** Baixa e decodifica a foto antes de ela entrar em cena. Falhas são ignoradas. */
export function preloadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().catch(() => undefined);
}

interface FlightOptions {
  image: string;
  source: Element;
  target: Element;
  stage: Element;
  /** Unidade do palco (`--u`), que dá a altura do arco. */
  unit: number;
}

/** A bike voa da vitrine até a sacola e some ao chegar. */
export async function flyToBag({ image, source, target, stage, unit }: FlightOptions) {
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const photo = document.createElement("img");
  photo.src = image;
  photo.alt = "";
  const flight = document.createElement("div");
  flight.className = "bike flying-bike";
  flight.append(photo);
  flight.style.width = `${from.width}px`;
  flight.style.transform = `translate3d(${from.x}px, ${from.y}px, 0)`;
  stage.append(flight);

  await new Promise<void>((resolve) => {
    animate(0, 1, {
      duration: 0.85,
      ease: inOut3,
      onUpdate: (progress) => {
        const x = lerp(from.x, to.x + (to.width - from.width) / 2, progress);
        const y =
          lerp(from.y, to.y + (to.height - from.height) / 2, progress) -
          Math.sin(Math.PI * progress) * 120 * unit;
        flight.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${lerp(1, 0.06, in2(progress))}) rotate(${-12 * progress}deg)`;
        flight.style.opacity = String(1 - clamp((progress - 0.85) / 0.15));
      },
      onComplete: resolve,
      onStop: resolve,
    });
  });
  flight.remove();
}
