import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@debikes",
  url: "https://www.instagram.com/debikes/",
};

const config: StoreConfig = {
  name: "Dé Bikes",
  tagline: "Bicicletas em Belo Horizonte",
  logo,
  favicon,
  lineName: "Dé Bikes",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Kanit", serif: "Kanit", display: "Kanit" },
  stage: { background: "#f1f0ea", ink: "#14130c" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Belo Horizonte/MG" },
    information: {
      city: "Belo Horizonte/MG",
      instagram,
    },
  },
  models: stockBikes([
    "gta-camaleao",
    "viking-flame",
    "gta-rebel-verde",
    "freeride-roxa",
    "viking-x-tuff",
    "freeride-laranja",
  ]),
  copy: catalogCopy("Dé Bikes", "Loja de bicicletas em Belo Horizonte/MG."),
};

export default config;
