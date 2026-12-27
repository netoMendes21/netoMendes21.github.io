import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@fragabikeshop",
  url: "https://www.instagram.com/fragabikeshop/",
};

const config: StoreConfig = {
  name: "Fraga Bike Shop",
  tagline: "Bicicletas em Belo Horizonte e Lagoa Santa",
  logo,
  favicon,
  lineName: "Fraga Bike Shop",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Kanit", serif: "Kanit", display: "Kanit" },
  stage: { background: "#efeeed", ink: "#1a1817" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em BH e Lagoa Santa", highlight: "2 lojas físicas" },
    information: {
      city: "Belo Horizonte e Lagoa Santa/MG",
      openingHours: "Segunda a sexta: 9h às 19h\nSábado: 9h às 16h",
      ...storeWhatsapp("(31) 99205-4465"),
      email: "ecommercefbs@hotmail.com",
      instagram,
    },
  },
  models: stockBikes([
    "oggi-cinza",
    "rava-branca",
    "absolute-azul",
    "oggi-oliva",
    "oxs-emtb",
    "mtb-aro29",
  ]),
  copy: catalogCopy("Fraga Bike Shop", "Loja de bicicletas em Belo Horizonte/MG."),
};

export default config;
