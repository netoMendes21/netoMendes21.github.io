import type { StoreConfig } from "../loja/types.ts";

/**
 * Registro automático das lojas.
 *
 * Toda pasta em `src/lojas/` que tiver um `config.ts` vira uma rota com o
 * nome da pasta (sem diferenciar maiúsculas): `src/lojas/Loja1/` → `/Loja1`.
 * Pastas começando com "_" são ignoradas (rascunhos).
 * Cada loja é carregada sob demanda: as imagens de uma loja nunca pesam nas outras.
 */
const loaders = import.meta.glob<{ default: StoreConfig }>("./*/config.ts");

export interface StoreEntry {
  slug: string;
  load: () => Promise<StoreConfig>;
}

export const stores: StoreEntry[] = Object.entries(loaders)
  .map(([path, load]) => ({
    slug: path.split("/")[1],
    load: () => load().then((module) => module.default),
  }))
  .filter(({ slug }) => !slug.startsWith("_"));

/** Rotas extras (aliases) declaradas fora do config para não precisar carregá-lo. */
const aliases: Record<string, string> = {
  bicicleta: "Pliko",
};

export function findStore(path: string): StoreEntry | undefined {
  const wanted = path.toLowerCase();
  const target = aliases[wanted]?.toLowerCase() ?? wanted;
  return stores.find(({ slug }) => slug.toLowerCase() === target);
}
