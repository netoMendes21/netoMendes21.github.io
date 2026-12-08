import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";
const THEME_COLORS: Record<Theme, string> = {
  light: "#e5e6ee",
  dark: "#0b1020",
};

function readSavedTheme(): Theme {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === "light" ? "dark" : "light";

      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // A troca de tema funciona mesmo com armazenamento bloqueado.
      }

      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
