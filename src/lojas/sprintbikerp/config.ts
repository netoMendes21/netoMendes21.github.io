import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@sprintbikerp",
  url: "https://www.instagram.com/sprintbikerp/",
};

const config: StoreConfig = {
  name: "Sprint Bike",
  tagline: "Bicicletas em São José do Rio Preto",
  logo,
  favicon,
  lineName: "Sprint Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Archivo", serif: "Archivo", display: "Archivo" },
  stage: { background: "#f1f0f0", ink: "#1c1b1d" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "São José do Rio Preto/SP" },
    information: {
      ...storeAddress({
        street: "Rua Pedro Amaral, 3138, Centro",
        city: "São José do Rio Preto/SP",
        postalCode: "15010-010",
      }),
      openingHours: "Segunda a sexta: 9h às 18h\nSábado: 9h às 13h",
      ...storeWhatsapp("(17) 99111-2940"),
      phone: "(17) 3232-3998",
      instagram,
    },
  },
  models: stockBikes([
    "viking-flame",
    "gios-frx",
    "noster-aro29",
    "alfameq-furia",
    "viking-x-tuff",
    "freeride-laranja",
  ]),
  copy: catalogCopy("Sprint Bike", "Loja de bicicletas em São José do Rio Preto/SP."),
};

export default config;
