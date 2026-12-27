import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  usePresence,
  usePresenceData,
} from "motion/react";
import type { CatalogBikeColor } from "../types.ts";
import { RollingBike, type RollingBikeHandle } from "./RollingBike.tsx";

const BRAKE = [0.16, 0.84, 0.3, 1] as const;
const LAUNCH = [0.6, 0, 0.84, 0.32] as const;

interface BikeRideProps {
  color: CatalogBikeColor;
  alt: string;
  /** 1 = a bike anda para a frente (direita); -1 = para trás. */
  direction: 1 | -1;
  /** Só entra em cena quando o cartão aparece na tela. */
  ready: boolean;
  delay?: number;
  /** Avança um pouco enquanto o cartão está em foco. */
  nudged?: boolean;
  reduced: boolean;
  lazy?: boolean;
}

/** A bike entra rodando na foto; ao trocar de cor, uma sai e a outra chega. */
export function BikeRide({ color, direction, ...ride }: BikeRideProps) {
  return (
    <AnimatePresence custom={direction}>
      <RidingBike key={color.image} color={color} {...ride} />
    </AnimatePresence>
  );
}

function RidingBike({
  color,
  alt,
  ready,
  delay = 0,
  nudged = false,
  reduced,
  lazy,
}: Omit<BikeRideProps, "direction">) {
  const [present, safeToRemove] = usePresence();
  const direction: 1 | -1 = usePresenceData() ?? 1;
  const frameRef = useRef<HTMLSpanElement>(null);
  const bikeRef = useRef<RollingBikeHandle>(null);
  const x = useMotionValue(0);
  const [arrived, setArrived] = useState(reduced);
  const startDelay = useRef(delay);
  const frame = color.photoFrame;

  useEffect(
    () =>
      x.on("change", (value) => {
        const photo = bikeRef.current?.image;
        const wheel = frame?.wheels?.[0];
        if (!photo || !wheel) return;
        bikeRef.current?.roll((value / (wheel[2] * photo.offsetWidth)) * (180 / Math.PI));
      }),
    [frame, x],
  );

  const distance = () => (frameRef.current?.parentElement?.clientWidth ?? 320) * 1.02;

  // Chegada: espera a foto carregar e freia no centro.
  useEffect(() => {
    if (reduced || !ready || !present) return;
    let cancelled = false;
    let stop = () => {};
    const photo = bikeRef.current?.image;
    (photo?.decode() ?? Promise.resolve())
      .catch(() => undefined)
      .then(() => {
        if (cancelled) return;
        x.jump(-direction * distance());
        setArrived(true);
        const ride = animate(x, 0, { duration: 0.95, delay: startDelay.current, ease: BRAKE });
        startDelay.current = 0;
        stop = () => ride.stop();
      });
    return () => {
      cancelled = true;
      stop();
    };
    // A direção vale só para o momento da troca.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present, ready, reduced, x]);

  // Saída: acelera para fora da foto.
  useEffect(() => {
    if (present) return;
    if (reduced) {
      safeToRemove();
      return;
    }
    const ride = animate(x, direction * distance(), {
      duration: 0.42,
      ease: LAUNCH,
      onComplete: safeToRemove,
    });
    return () => ride.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present, reduced]);

  useEffect(() => {
    if (reduced || !arrived || !present || (!nudged && x.get() === 0) || x.isAnimating()) return;
    const ride = animate(x, nudged ? 9 : 0, { type: "spring", stiffness: 170, damping: 20 });
    return () => ride.stop();
  }, [arrived, nudged, present, reduced, x]);

  const style: CSSProperties | undefined = frame && {
    width: `${100 / frame.wheelSpan}%`,
    translate: `${-100 * frame.wheelCenter}% ${100 * (1 - frame.wheelBottom)}%`,
    rotate: frame.rotation ? `${frame.rotation}deg` : undefined,
  };

  return (
    <motion.span
      ref={frameRef}
      className="bike-gallery-image-frame bike-ride"
      data-waiting={!arrived || undefined}
      style={{ x }}
    >
      <span className="bike-gallery-framed-image" style={style}>
        <RollingBike
          ref={bikeRef}
          image={color.image}
          wheels={frame?.wheels}
          rearRack={frame?.rearRack}
          fork={frame?.fork}
          alt={alt}
          lazy={lazy}
        />
      </span>
    </motion.span>
  );
}
