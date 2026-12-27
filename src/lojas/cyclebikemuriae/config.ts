import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@cyclebikemuriae",
  url: "https://www.instagram.com/cyclebikemuriae/",
};

const config: StoreConfig = {
  name: "Cycle Bike",
  tagline: "Bicicletas em Muriaé/MG",
  logo,
  favicon,
  lineName: "Cycle Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Barlow", serif: "Barlow", display: "Barlow" },
  stage: { background: "#ececee", ink: "#222327" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Muriaé/MG" },
    information: {
      city: "Muriaé/MG",
      instagram,
    },
  },
  models: stockBikes([
    "freeride-laranja",
    "evolo-branca",
    "rava-turquesa",
    "gti-azul",
    "south-rosa",
    "v8-pro",
  ]),
  copy: catalogCopy("Cycle Bike", "Loja de bicicletas em Muriaé/MG."),
};

export default config;
