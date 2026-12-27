import { useEffect, useImperativeHandle, useRef, type ReactEventHandler, type Ref } from "react";
import type { BikeWheels } from "../types.ts";
import { splitWheels, WHEEL_BLEED } from "../engine/wheels.ts";
import "./rolling-bike.css";

export interface RollingBikeHandle {
  /** Gira as rodas para o ângulo dado. Em voltas completas, mostra a foto original. */
  roll: (degrees: number) => void;
  image: HTMLImageElement | null;
}

interface RollingBikeProps {
  ref?: Ref<RollingBikeHandle>;
  image: string;
  wheels?: BikeWheels;
  rearRack?: readonly [from: number, to: number];
  fork?: readonly [from: number, to: number];
  alt: string;
  lazy?: boolean;
  fetchPriority?: "high" | "low";
  onLoad?: ReactEventHandler<HTMLImageElement>;
}

/** Foto de bike cujas rodas giram enquanto ela se desloca. */
export function RollingBike({
  ref,
  image,
  wheels,
  rearRack,
  fork,
  alt,
  lazy,
  fetchPriority,
  onLoad,
}: RollingBikeProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const spinning = useRef<{ wheel: HTMLCanvasElement; stretch: number }[] | null>(null);

  useEffect(
    () => () => {
      // As camadas dependem da foto: ao trocar de imagem, são refeitas.
      rootRef.current?.querySelector(".rolling-bike-layers")?.replaceChildren();
      rootRef.current?.removeAttribute("data-rolling");
      spinning.current = null;
    },
    [image, wheels],
  );

  useImperativeHandle(ref, () => {
    const prepare = () => {
      const photo = imageRef.current;
      const holder = rootRef.current?.querySelector(".rolling-bike-layers");
      if (spinning.current || !wheels || !holder || !photo?.complete || !photo.naturalWidth)
        return spinning.current;
      const layers = splitWheels(photo, wheels, rearRack, fork);
      if (!layers) return null;

      const aspect = photo.naturalHeight / photo.naturalWidth;
      spinning.current = [layers.rear, layers.front].map((wheel, index) => {
        const [x, y, rx, ry] = wheels[index];
        wheel.className = "rolling-bike-wheel";
        wheel.style.left = `${100 * x}%`;
        wheel.style.top = `${100 * y}%`;
        wheel.style.width = `${200 * WHEEL_BLEED * ry * aspect}%`;
        return { wheel, stretch: rx / (ry * aspect) };
      });
      layers.body.className = "rolling-bike-body";
      holder.replaceChildren(layers.rear, layers.front, layers.body);
      return spinning.current;
    };

    return {
      get image() {
        return imageRef.current;
      },
      roll(degrees) {
        const root = rootRef.current;
        if (!root) return;
        const angle = degrees % 360;
        const resting = Math.abs(angle) < 0.05 || Math.abs(angle) > 359.95;
        const parts = resting ? null : prepare();
        root.toggleAttribute("data-rolling", Boolean(parts));
        parts?.forEach(({ wheel, stretch }) => {
          wheel.style.transform = `translate(-50%, -50%) scaleX(${stretch}) rotate(${angle}deg)`;
        });
      },
    };
  }, [fork, rearRack, wheels]);

  return (
    <span className="rolling-bike" ref={rootRef}>
      <img
        ref={imageRef}
        src={image}
        alt={alt}
        draggable={false}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={onLoad}
      />
      {wheels && <span className="rolling-bike-layers" aria-hidden="true" />}
    </span>
  );
}
