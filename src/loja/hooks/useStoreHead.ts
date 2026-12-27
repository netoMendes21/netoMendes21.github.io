import { useEffect, useLayoutEffect } from "react";
import type { StoreConfig } from "../types.ts";

function setMeta(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.append(meta);
  }
  meta.content = content;
}

function fontLink(family: string, axes: string) {
  const href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}:${axes}&display=swap`;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  return link;
}

/** Ícone gerado com a inicial da loja, usado quando não há favicon próprio. */
function letterFavicon(letter: string, background: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${background}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="${color}">${letter}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Carrega as fontes da loja. `ready` resolve quando elas podem ser usadas; `cleanup` as remove. */
export function loadStoreFonts(config: StoreConfig) {
  const { sans, serif, display } = config.fonts;
  const unifiedFamily = sans === serif && sans === display;
  const links = unifiedFamily
    ? [fontLink(sans, "ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,800")]
    : [fontLink(sans, "wght@300;400;500;600;700"), fontLink(serif, "ital,wght@1,400")];
  if (display && !unifiedFamily) links.push(fontLink(display, "ital,wght@1,800"));

  const loaded = links.map(
    (link) =>
      new Promise<void>((resolve) => {
        link.addEventListener("load", () => resolve(), { once: true });
        link.addEventListener("error", () => resolve(), { once: true });
        document.head.append(link);
      }),
  );

  const ready = Promise.all(loaded).then(() =>
    Promise.allSettled([
      document.fonts.load(`700 64px "${config.fonts.sans}"`),
      document.fonts.load(`italic 400 64px "${config.fonts.serif}"`),
      ...(config.fonts.display
        ? [document.fonts.load(`italic 800 64px "${config.fonts.display}"`)]
        : []),
    ]),
  );

  return { ready, cleanup: () => links.forEach((link) => link.remove()) };
}

/** Dá à página a identidade da loja: título, descrição, idioma, cor do navegador e favicon. */
export function useStoreHead(config: StoreConfig, background: string) {
  useLayoutEffect(() => {
    setMeta("theme-color", background);
    document.documentElement.style.background = background;
  }, [background]);

  useEffect(() => {
    const first = config.models[0]?.palette;
    document.title = `${config.name} — ${config.tagline}`;
    setMeta("description", `${config.name}: ${config.tagline}.`);
    document.documentElement.lang = config.locale;

    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.append(icon);
    }
    icon.href =
      config.favicon ??
      letterFavicon(
        config.name.charAt(0).toUpperCase(),
        first?.surface ?? config.stage.ink,
        first?.onSurface ?? config.stage.background,
      );
  }, [config]);
}
