import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@jangabike",
  url: "https://www.instagram.com/jangabike/",
};

const config: StoreConfig = {
  name: "Janga Bike",
  tagline: "Bicicletas, peças e acessórios em Paulista/PE",
  logo,
  favicon,
  lineName: "Janga Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Kanit", serif: "Kanit", display: "Kanit" },
  stage: { background: "#f2eee9", ink: "#1c1410" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Paulista/PE" },
    information: {
      city: "Paulista/PE",
      ...storeWhatsapp("(81) 99901-4382"),
      instagram,
    },
  },
  models: stockBikes([
    "freeride-laranja",
    "oggi-oliva",
    "thor-mtb",
    "tsw-vermelha-azul",
    "evolo-rosa",
    "rava-lite",
  ]),
  copy: catalogCopy("Janga Bike", "Loja de bicicletas em Paulista/PE."),
};

export default config;
