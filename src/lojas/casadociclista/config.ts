import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@casadociclistavr",
  url: "https://www.instagram.com/casadociclistavr/",
};

const config: StoreConfig = {
  name: "Casa do Ciclista",
  tagline: "Bicicletaria e mobilidade elétrica em Volta Redonda",
  logo,
  favicon,
  lineName: "Casa do Ciclista",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Saira", serif: "Saira", display: "Saira" },
  stage: { background: "#f0eeee", ink: "#1a1718" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em Volta Redonda/RJ", highlight: "Serviço de leva e traz" },
    information: {
      ...storeAddress({
        street: "Travessa Joaquim Tavares, 70, Aterrado",
        city: "Volta Redonda/RJ",
      }),
      openingHours: "Segunda a sexta: 8h às 18h\nSábado: 8h às 13h\nDomingo: fechado",
      ...storeWhatsapp("(24) 99334-2812"),
      phone: "(24) 3026-4444",
      email: "casadociclistavr@hotmail.com",
      instagram,
    },
  },
  models: [
    // Fotos do Instagram da própria loja.
    ...stockBikes(["viking-x-tuff", "mtb-aro29"], { confirmed: true }),
    ...stockBikes(["wehawk-01", "freeride-laranja", "gti-preta", "trinity-m1"]),
  ],
  copy: catalogCopy(
    "Casa do Ciclista",
    "Bicicletaria no Aterrado, em Volta Redonda: bicicletas, elétricas, peças e manutenção. Serviço de leva e traz e troca da sua bike seminova por uma nova, mediante avaliação.",
  ),
};

export default config;
