import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@bikeshopsul",
  url: "https://www.instagram.com/bikeshopsul/",
};

const config: StoreConfig = {
  name: "Bike Shop Sul",
  tagline: "Bicicletas e elétricas no Rio Grande do Sul",
  logo,
  favicon,
  lineName: "Bike Shop Sul",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Exo 2", serif: "Exo 2", display: "Exo 2" },
  stage: { background: "#f1efe9", ink: "#1a1710" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "No Rio Grande do Sul", highlight: "5 lojas" },
    information: {
      ...storeAddress(
        { street: "Rua Dr. Bruno de Andrade, 544, Bela Vista", city: "Montenegro/RS (matriz)" },
        "Bike Shop Sul, Rua Dr. Bruno de Andrade, 544, Montenegro/RS",
      ),
      ...storeWhatsapp("(51) 3632-9332"),
      instagram,
    },
  },
  models: stockBikes([
    "v8-pro",
    "caloi-mobylette",
    "trinity-m1",
    "scooter-retro",
    "streetgo-s17",
    "triciclo-fenix",
  ]),
  copy: catalogCopy(
    "Bike Shop Sul",
    "Bicicletas e elétricas com lojas em Montenegro, Taquari, Carlos Barbosa e Canoas.",
  ),
};

export default config;
