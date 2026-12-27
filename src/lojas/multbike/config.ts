import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@multbike__",
  url: "https://www.instagram.com/multbike__/",
};

const config: StoreConfig = {
  name: "Mult Bike Campos",
  tagline: "Bicicletas e elétricas em Campos dos Goytacazes",
  logo,
  favicon,
  lineName: "Mult Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: {
    sans: "Barlow Semi Condensed",
    serif: "Barlow Semi Condensed",
    display: "Barlow Semi Condensed",
  },
  stage: { background: "#eef1ea", ink: "#141a10" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Loja em", highlight: "Campos dos Goytacazes/RJ" },
    information: {
      ...storeAddress({
        street: "Av. José Alves de Azevedo, 214",
        city: "Campos dos Goytacazes/RJ",
        postalCode: "28025-496",
      }),
      ...storeWhatsapp("(22) 99605-1850"),
      phone: "(22) 2725-0684",
      instagram,
    },
  },
  // Fotos do Instagram da própria loja, do catálogo feito em dezembro de 2026.
  models: stockBikes(
    [
      "thor-mtb",
      "trinity-m1",
      "south-hunter",
      "evolo-branca",
      "south-rosa",
      "evolo-preta",
      "evolo-rosa",
      "cairu-star",
    ],
    { confirmed: true },
  ),
  copy: catalogCopy(
    "Mult Bike Campos",
    "Bicicletas de passeio, modelos infantis, mountain bikes e mobilidade elétrica em Campos dos Goytacazes, RJ.",
  ),
};

export default config;
