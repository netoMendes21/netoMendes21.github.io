import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@bikepointsc",
  url: "https://www.instagram.com/bikepointsc/",
};

const config: StoreConfig = {
  name: "Bike Point",
  tagline: "Bicicletas em Criciúma e Florianópolis",
  logo,
  favicon,
  lineName: "Bike Point",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Archivo", serif: "Archivo", display: "Archivo" },
  stage: { background: "#f4f3ee", ink: "#17150c" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em Santa Catarina", highlight: "Criciúma e Floripa" },
    information: {
      city: "Criciúma e Florianópolis/SC",
      instagram,
    },
  },
  models: stockBikes([
    "viking-flame",
    "gti-preta",
    "rava-branca",
    "absolute-azul",
    "cairu-star",
    "streetgo-s17",
  ]),
  copy: catalogCopy("Bike Point", "Loja de bicicletas em Criciúma e Florianópolis/SC."),
};

export default config;
