import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@maniadebikeoficial",
  url: "https://www.instagram.com/maniadebikeoficial/",
};

const config: StoreConfig = {
  name: "Mania de Bike",
  tagline: "Loja e oficina de bikes e elétricas em Campos",
  logo,
  favicon,
  lineName: "Mania de Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Kanit", serif: "Kanit", display: "Kanit" },
  stage: { background: "#f3f0ec", ink: "#1a1715" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Em Campos/RJ", highlight: "Entrega em casa" },
    information: {
      ...storeAddress({
        street: "Rua Antônio Siqueira da Rocha, 26, Vivendas do Coqueiro I",
        city: "Campos dos Goytacazes/RJ",
      }),
      ...storeWhatsapp("(22) 99727-2749"),
      email: "dyovannasimao6@gmail.com",
      instagram,
    },
  },
  models: [
    // Fotos do Instagram da própria loja.
    ...stockBikes(["wehawk-01", "infantil-rosa"], { confirmed: true }),
    ...stockBikes(["v8-pro", "passion-creme", "caloi-mobylette", "rava-lite"]),
  ],
  copy: catalogCopy(
    "Mania de Bike",
    "Loja e oficina de bikes em Campos dos Goytacazes, especialista em bicicleta elétrica. Peças, revisões e consertos, com entrega em casa e pagamento na entrega.",
  ),
};

export default config;
