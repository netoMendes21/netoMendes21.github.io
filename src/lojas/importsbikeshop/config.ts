import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@importsbikeshop",
  url: "https://www.instagram.com/importsbikeshop/",
};

const config: StoreConfig = {
  name: "Imports Bike Shop",
  tagline: "Bicicletas em Bauru/SP",
  logo,
  logoIsSymbol: true,
  favicon,
  lineName: "Imports Bike Shop",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Red Hat Display", serif: "Red Hat Display", display: "Red Hat Display" },
  stage: { background: "#eeeeee", ink: "#111112" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Bauru/SP" },
    information: {
      city: "Bauru/SP",
      instagram,
    },
  },
  models: stockBikes([
    "oggi-cinza",
    "gta-camaleao",
    "v29-pro",
    "gti-azul",
    "evolo-branca",
    "streetgo-s17",
  ]),
  copy: catalogCopy("Imports Bike Shop", "Loja de bicicletas em Bauru/SP."),
};

export default config;
