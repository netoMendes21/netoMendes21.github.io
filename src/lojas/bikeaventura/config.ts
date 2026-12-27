import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@bikeaventura",
  url: "https://www.instagram.com/bikeaventura/",
};

const config: StoreConfig = {
  name: "Bike Aventura",
  tagline: "Bicicletas em Natal/RN",
  logo,
  favicon,
  lineName: "Bike Aventura",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Fira Sans", serif: "Fira Sans", display: "Fira Sans" },
  stage: { background: "#f3f1f0", ink: "#1b1718" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Natal/RN" },
    information: {
      city: "Natal/RN",
      ...storeWhatsapp("(84) 99903-0208"),
      instagram,
    },
  },
  models: stockBikes([
    "mtb-aro29",
    "evolo-preta",
    "absolute-azul",
    "rava-branca",
    "passion-creme",
    "wehawk-01",
  ]),
  copy: catalogCopy("Bike Aventura", "Loja de bicicletas em Natal/RN."),
};

export default config;
