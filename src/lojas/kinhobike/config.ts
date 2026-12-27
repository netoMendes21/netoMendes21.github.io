import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@kinhobike.oficial_",
  url: "https://www.instagram.com/kinhobike.oficial_/",
};

const config: StoreConfig = {
  name: "Kinhobike",
  tagline: "Bicicletas em Recife/PE",
  logo,
  favicon,
  lineName: "Kinhobike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Montserrat", serif: "Montserrat", display: "Montserrat" },
  stage: { background: "#f0eeee", ink: "#161516" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em Recife/PE", highlight: "Desde 2007" },
    information: {
      city: "Recife/PE",
      ...storeWhatsapp("(81) 98780-1193"),
      instagram,
    },
  },
  models: stockBikes([
    "tsw-vermelha-azul",
    "evolo-preta",
    "viking-x-tuff",
    "gta-camaleao",
    "cairu-star",
    "wehawk-01",
  ]),
  copy: catalogCopy("Kinhobike", "Loja de bicicletas em Recife/PE, desde 2007."),
};

export default config;
