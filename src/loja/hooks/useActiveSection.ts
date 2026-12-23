import { useEffect, useState } from "react";

/** Seção que cruza o meio da tela. Também rola até a seção indicada na URL ao abrir a página. */
export function useActiveSection(sectionIds: readonly string[], enabled: boolean) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const fragment = window.location.hash.slice(1);
    if (sectionIds.includes(fragment)) document.getElementById(fragment)?.scrollIntoView();
  }, [enabled, sectionIds]);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActiveSection(target.id);
          else setActiveSection((current) => (current === target.id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [enabled, sectionIds]);

  return activeSection;
}
