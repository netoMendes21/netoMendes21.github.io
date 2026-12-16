import type { StoreConfig } from "../loja/types.ts";

/**
 * Registro automático das lojas.
 *
 * Toda pasta em `src/lojas/` que tiver um `config.ts` vira uma rota com o
 * nome da pasta (sem diferenciar maiúsculas): `src/lojas/Loja1/` → `/Loja1`.
 * Pastas começando com "_" são ignoradas (rascunhos).
 * Cada loja é carregada sob demanda: as imagens de uma loja nunca pesam nas outras.
 */
const loaders = import.meta.glob<{ default: StoreConfig }>([
  "./*/config.ts",
  "!./_*/config.ts",
]);

export interface StoreEntry {
  slug: string;
  load: () => Promise<StoreConfig>;
}

export const stores: StoreEntry[] = Object.entries(loaders).map(
  ([path, load]) => ({
    slug: path.split("/")[1],
    load: () => load().then((module) => module.default),
  }),
);

export function findStore(path: string): StoreEntry | undefined {
  const wanted = path.toLowerCase();
  return stores.find(({ slug }) => slug.toLowerCase() === wanted);
}
