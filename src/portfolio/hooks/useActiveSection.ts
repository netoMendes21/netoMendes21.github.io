import { useCallback, useEffect, useRef, useState } from "react";

/** A seção passa a ser a atual quando o topo dela cruza esta altura da tela. */
const LINE = 0.42;
/** Tempo sem rolagem para considerar que a página parou. */
const IDLE_MS = 160;

/** Índice da seção que está na tela. `goTo` marca a escolhida sem passar pelas do caminho. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(0);
  const isTravelling = useRef(false);
  const idleTimer = useRef(0);
  const key = ids.join(" ");

  useEffect(() => {
    const sections = key.split(" ").map((id) => document.getElementById(id));

    const update = () => {
      const { scrollHeight } = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) {
        setActive(sections.length - 1);
        return;
      }
      const line = window.innerHeight * LINE;
      const passed = sections.filter(
        (section) => section && section.getBoundingClientRect().top <= line,
      );
      setActive(Math.max(0, passed.length - 1));
    };

    const handleScroll = () => {
      if (!isTravelling.current) {
        update();
        return;
      }
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        isTravelling.current = false;
      }, IDLE_MS);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", update);
      window.clearTimeout(idleTimer.current);
    };
  }, [key]);

  const goTo = useCallback((index: number) => {
    isTravelling.current = true;
    setActive(index);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => {
      isTravelling.current = false;
    }, IDLE_MS * 2);
  }, []);

  return { active, goTo };
}
