import { useEffect, useState, type RefObject } from "react";

/** Distância rolada, em pixels, até o menu sair de cena ou voltar. */
const HIDE_AFTER = 14;
const SHOW_AFTER = 6;

const scrollTop = () => Math.max(0, window.scrollY);

/** Esconde o menu ao rolar para baixo e o mostra de novo ao rolar para cima. */
export function useAutoHideNav(navRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let previousY = scrollTop();
    let direction = 0;
    let distance = 0;

    const reveal = () => {
      previousY = scrollTop();
      direction = 0;
      distance = 0;
      setNavHidden(false);
    };

    const onScroll = () => {
      const currentY = scrollTop();
      const delta = currentY - previousY;
      previousY = currentY;

      if (currentY <= (navRef.current?.offsetHeight ?? 0)) {
        reveal();
        return;
      }
      if (!delta) return;

      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) {
        direction = nextDirection;
        distance = 0;
      }
      distance += Math.abs(delta);

      if (distance >= (direction > 0 ? HIDE_AFTER : SHOW_AFTER)) {
        setNavHidden(direction > 0);
        distance = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", reveal);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", reveal);
    };
  }, [enabled, navRef]);

  return navHidden;
}
