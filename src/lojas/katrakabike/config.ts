import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@katrakabike",
  url: "https://www.instagram.com/katrakabike/",
};

const config: StoreConfig = {
  name: "Katraka Bike",
  tagline: "Bicicletas em Paulista/PE",
  logo,
  logoIsSymbol: true,
  favicon,
  lineName: "Katraka Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Montserrat", serif: "Montserrat", display: "Montserrat" },
  stage: { background: "#f4efe4", ink: "#1c1912" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Paulista/PE" },
    information: {
      city: "Paulista/PE",
      ...storeWhatsapp("(81) 99118-4444"),
      instagram,
    },
  },
  models: stockBikes([
    "gti-preta",
    "viking-flame",
    "tsw-vermelha-azul",
    "south-hunter",
    "passion-creme",
    "caloi-mobylette",
  ]),
  copy: catalogCopy("Katraka Bike", "Loja de bicicletas em Paulista/PE."),
};

export default config;
