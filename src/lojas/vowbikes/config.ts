import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@vowbikes",
  url: "https://www.instagram.com/vowbikes/",
};

const config: StoreConfig = {
  name: "Vow Bikes",
  tagline: "Bicicletas em Fortaleza",
  logo,
  favicon,
  lineName: "Vow Bikes",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Barlow Condensed", serif: "Barlow Condensed", display: "Barlow Condensed" },
  stage: { background: "#ebf1ed", ink: "#0d1912" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Fortaleza/CE" },
    information: {
      ...storeAddress({
        street: "Rua Tibúrcio Cavalcante, 1631, Aldeota",
        city: "Fortaleza/CE",
        postalCode: "60125-045",
      }),
      openingHours: "Segunda a sexta: 8h30 às 18h30\nSábado: 9h às 14h",
      ...storeWhatsapp("(85) 99942-9396"),
      instagram,
    },
  },
  models: stockBikes([
    "sunpeed-triton",
    "queen-titan-laranja",
    "cannondale-trail",
    "oggi-oliva",
    "sunpeed-astro",
    "caloi-mobylette",
  ]),
  copy: catalogCopy("Vow Bikes", "Loja de bicicletas em Fortaleza/CE."),
};

export default config;
