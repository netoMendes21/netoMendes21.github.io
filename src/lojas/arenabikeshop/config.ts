import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@arenabikeshop",
  url: "https://www.instagram.com/arenabikeshop/",
};

const config: StoreConfig = {
  name: "Arena Bike Shop",
  tagline: "Bicicletas, peças e acessórios",
  logo,
  favicon,
  lineName: "Arena Bike Shop",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Exo 2", serif: "Exo 2", display: "Exo 2" },
  stage: { background: "#ededee", ink: "#1d1e20" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Fale com a loja", highlight: "@arenabikeshop" },
    information: {
      instagram,
    },
  },
  models: stockBikes([
    "freeride-laranja",
    "oggi-oliva",
    "tsw-vermelha-azul",
    "rava-branca",
    "gti-preta",
    "v29-pro",
  ]),
  copy: catalogCopy("Arena Bike Shop", "Loja de bicicletas."),
};

export default config;
