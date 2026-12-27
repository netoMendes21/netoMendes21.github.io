import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { measureStage } from "../engine/layout.ts";

interface StageLayoutOptions {
  /** Elementos medidos, por ordem de preferência. Sem nenhum, mede a janela. */
  surfaces: readonly RefObject<HTMLElement | null>[];
  /** Acompanha o elemento (catálogos) em vez da janela. */
  followSurface: boolean;
  emphasis: number;
  desktopGap?: number;
}

/** Geometria do palco, refeita quando a tela muda de tamanho. */
export function useStageLayout({
  surfaces,
  followSurface,
  emphasis,
  desktopGap,
}: StageLayoutOptions) {
  const [layout, setLayout] = useState(() =>
    measureStage(window.innerWidth, window.innerHeight, emphasis, desktopGap),
  );
  const layoutRef = useRef(layout);
  layoutRef.current = layout;
  const surfacesRef = useRef(surfaces);
  surfacesRef.current = surfaces;

  useLayoutEffect(() => {
    const update = (width: number, height: number) =>
      setLayout((current) =>
        current.vw === width && current.vh === height
          ? current
          : measureStage(width, height, emphasis, desktopGap),
      );

    const surface = followSurface
      ? surfacesRef.current.find(({ current }) => current)?.current
      : undefined;
    if (surface) {
      const measure = () => update(surface.clientWidth, surface.clientHeight);
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(surface);
      return () => observer.disconnect();
    }

    const onResize = () => update(window.innerWidth, window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [desktopGap, emphasis, followSurface]);

  return [layout, layoutRef] as const;
}
