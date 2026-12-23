import { useState } from "react";

function readStoredTheme(key: string) {
  try {
    return window.localStorage.getItem(key) === "dark";
  } catch {
    return false;
  }
}

/** Tema claro/escuro da loja, lembrado entre visitas. */
export function useStoreTheme(storeSlug: string, enabled: boolean) {
  const key = `${storeSlug}-theme`;
  const [darkTheme, setDarkTheme] = useState(() => enabled && readStoredTheme(key));

  function toggleTheme() {
    const nextDark = !darkTheme;
    setDarkTheme(nextDark);
    try {
      window.localStorage.setItem(key, nextDark ? "dark" : "light");
    } catch {
      // O tema continua alternando quando o armazenamento está indisponível.
    }
  }

  return [darkTheme, toggleTheme] as const;
}
