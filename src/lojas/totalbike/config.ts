import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@total.bike",
  url: "https://www.instagram.com/total.bike/",
};

const config: StoreConfig = {
  name: "Total Bike",
  tagline: "Loja de bicicletas em Guarapari há mais de 28 anos",
  logo,
  favicon,
  lineName: "Total Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Exo 2", serif: "Exo 2", display: "Exo 2" },
  stage: { background: "#f3efee", ink: "#211a1b" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em Guarapari/ES", highlight: "Há mais de 28 anos" },
    information: {
      ...storeAddress({ street: "Av. Padre José de Anchieta, 1315", city: "Guarapari/ES" }),
      ...storeWhatsapp("(27) 99747-3418"),
      instagram,
    },
  },
  models: [
    // Fotos do Instagram da própria loja.
    ...stockBikes(["caloi-mobylette", "v8-pro", "v29-pro", "scooter-retro", "freeride-roxa"], {
      confirmed: true,
    }),
    ...stockBikes(["absolute-azul"]),
  ],
  copy: catalogCopy(
    "Total Bike",
    "Loja de bicicletas em Guarapari há mais de 28 anos, com bikes nacionais e importadas, e-bikes e scooters. Centro técnico autorizado SRAM, RockShox e Manitou.",
  ),
};

export default config;
