import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@lojabikeceara",
  url: "https://www.instagram.com/lojabikeceara/",
};

const config: StoreConfig = {
  name: "Bike Ceará",
  tagline: "Bicicletas em Maracanaú/CE",
  logo,
  favicon,
  lineName: "Bike Ceará",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Saira", serif: "Saira", display: "Saira" },
  stage: { background: "#efeeee", ink: "#161516" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Maracanaú/CE" },
    information: {
      ...storeAddress({
        street: "Av. Dr. Mendel Steinbruch, 3335, Pajuçara",
        city: "Maracanaú/CE",
        postalCode: "61932-200",
      }),
      openingHours: "Segunda a sexta: 8h às 18h\nSábado: 8h às 13h",
      ...storeWhatsapp("(85) 99852-2588"),
      instagram,
    },
  },
  models: stockBikes([
    "queen-titan-branca",
    "ksw-xlt",
    "oggi-oliva",
    "gti-preta",
    "caloi-mobylette",
    "oggi-cinza",
  ]),
  copy: catalogCopy("Bike Ceará", "Loja de bicicletas em Maracanaú/CE."),
};

export default config;
