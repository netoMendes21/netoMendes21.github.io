import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@calilsportbike",
  url: "https://www.instagram.com/calilsportbike/",
};

const config: StoreConfig = {
  name: "Calil Sport Bike",
  tagline: "Bicicletas em Campos dos Goytacazes",
  logo,
  favicon,
  lineName: "Calil Sport Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Rubik", serif: "Rubik", display: "Rubik" },
  stage: { background: "#ebf1ee", ink: "#10231a" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Campos dos Goytacazes/RJ" },
    information: {
      city: "Campos dos Goytacazes/RJ",
      instagram,
    },
  },
  models: stockBikes([
    "absolute-azul",
    "gta-rebel-verde",
    "south-hunter",
    "rava-turquesa",
    "thor-mtb",
    "infantil-rosa",
  ]),
  copy: catalogCopy("Calil Sport Bike", "Loja de bicicletas em Campos dos Goytacazes/RJ."),
};

export default config;
