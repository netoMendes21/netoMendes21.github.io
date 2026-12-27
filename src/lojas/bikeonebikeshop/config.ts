import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@bikeonebikeshop",
  url: "https://www.instagram.com/bikeonebikeshop/",
};

const config: StoreConfig = {
  name: "Bike One",
  tagline: "Bicicletas em Montes Claros/MG",
  logo,
  favicon,
  lineName: "Bike One",
  locale: "pt-BR",
  currency: "BRL",
  fonts: {
    sans: "Barlow Semi Condensed",
    serif: "Barlow Semi Condensed",
    display: "Barlow Semi Condensed",
  },
  stage: { background: "#efedeb", ink: "#1b1a19" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Montes Claros/MG" },
    information: {
      city: "Montes Claros/MG",
      ...storeWhatsapp("(38) 99863-3206"),
      instagram,
    },
  },
  models: stockBikes([
    "gti-preta",
    "oggi-oliva",
    "oggi-cinza",
    "freeride-laranja",
    "v8-pro",
    "oxs-emtb",
  ]),
  copy: catalogCopy("Bike One", "Loja de bicicletas em Montes Claros/MG."),
};

export default config;
