import { useEffect, useState } from "react";
import type { StoreEntry } from "../lojas/index.ts";
import type { StoreConfig } from "./types.ts";
import { BikeStore } from "./BikeStore.tsx";

export default function StorePage({ entry }: { entry: StoreEntry }) {
  const [config, setConfig] = useState<StoreConfig | null>(null);

  useEffect(() => {
    let active = true;
    entry.load().then((loaded) => {
      if (active) setConfig(loaded);
    });
    return () => {
      active = false;
    };
  }, [entry]);

  if (!config) return null;
  return <BikeStore config={config} slug={entry.slug} />;
}
