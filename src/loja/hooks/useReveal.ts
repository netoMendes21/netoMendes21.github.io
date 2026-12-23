import { useEffect, type RefObject } from "react";

/**
 * Marca com `data-seen` os elementos `[data-reveal]` quando entram na tela.
 * As animações ficam no CSS da loja. Sem `data-seen` nada fica escondido
 * para quem prefere menos movimento.
 */
export function useReveal(rootRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-seen", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [enabled, rootRef]);
}
