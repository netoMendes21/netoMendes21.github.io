import { useEffect, useState } from "react";
import type { StoreEntry } from "../lojas/index.ts";
import type { StoreConfig } from "./types.ts";
import { BikeStore } from "./BikeStore.tsx";

export default function StorePage({ entry }: { entry: StoreEntry }) {
  const [config, setConfig] = useState<StoreConfig | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    entry.load().then(
      (loaded) => {
        if (active) setConfig(loaded);
      },
      () => {
        if (active) setLoadFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [entry]);

  if (loadFailed)
    return (
      <main className="store-load-error" role="alert">
        <p>Não foi possível carregar o catálogo.</p>
        <button type="button" onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
      </main>
    );
  if (!config) return null;
  return <BikeStore config={config} slug={entry.slug} />;
}
