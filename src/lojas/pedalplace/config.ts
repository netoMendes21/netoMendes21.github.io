import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@pedalplace.bikeshop",
  url: "https://www.instagram.com/pedalplace.bikeshop/",
};

const config: StoreConfig = {
  name: "Pedal Place Bike Shop",
  tagline: "Bicicletas em São Paulo",
  logo,
  favicon,
  lineName: "Pedal Place",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Barlow Condensed", serif: "Barlow Condensed", display: "Barlow Condensed" },
  stage: { background: "#f3f2ea", ink: "#14140f" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "São Paulo/SP" },
    information: {
      city: "São Paulo/SP",
      instagram,
    },
  },
  models: stockBikes([
    "rava-branca",
    "oggi-cinza",
    "gti-preta",
    "caloi-mobylette",
    "passion-creme",
    "absolute-azul",
  ]),
  copy: catalogCopy("Pedal Place Bike Shop", "Loja de bicicletas em São Paulo/SP."),
};

export default config;
