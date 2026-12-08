import { useCallback, useEffect, useState } from "react";

export interface BagItem {
  key: string;
  modelId: string;
  /** Nome da opção escolhida em cada peça, na ordem de `config.parts`. */
  choices: string[];
}

function read(storageKey: string): BagItem[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as BagItem[]) : [];
  } catch {
    return [];
  }
}

/** Sacola persistida por loja (cada loja tem a sua, independente). */
export function useBag(slug: string) {
  const storageKey = `loja:${slug.toLowerCase()}:sacola`;
  const [items, setItems] = useState<BagItem[]>(() => read(storageKey));

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Sem armazenamento a sacola continua funcionando durante a visita.
    }
  }, [items, storageKey]);

  const add = useCallback((modelId: string, choices: string[]) => {
    const key = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    setItems((current) => [...current, { key, modelId, choices }]);
  }, []);

  const remove = useCallback((key: string) => {
    setItems((current) => current.filter((item) => item.key !== key));
  }, []);

  return { items, add, remove };
}
