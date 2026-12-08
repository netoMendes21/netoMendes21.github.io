import { useEffect, useRef, useState } from "react";

const REVEAL_THRESHOLD = 0.12;

const supportsObserver =
  typeof window !== "undefined" && "IntersectionObserver" in window;

/**
 * Revela o elemento ao entrar na tela e o esconde de novo ao sair,
 * exceto quando o foco do teclado está dentro dele.
 * Retorna a ref do elemento e as classes que devem ser aplicadas.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !supportsObserver) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (!element.contains(document.activeElement)) setIsVisible(false);
          return;
        }

        if (entry.intersectionRatio >= REVEAL_THRESHOLD) setIsVisible(true);
      },
      { threshold: [0, REVEAL_THRESHOLD] },
    );

    // Aguarda a pintura inicial para animar também o conteúdo que já está na tela.
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => observer.observe(element));
    });

    const handleFocusIn = () => setIsVisible(true);
    element.addEventListener("focusin", handleFocusIn);

    return () => {
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      observer.disconnect();
      element.removeEventListener("focusin", handleFocusIn);
    };
  }, []);

  const revealClassName = supportsObserver
    ? isVisible
      ? "scroll-reveal is-visible"
      : "scroll-reveal"
    : undefined;

  return { ref, revealClassName };
}
