import type { StoreConfig } from "../../loja/types.ts";
import { catalogCopy, storeAddress, storeWhatsapp } from "../../loja/catalogConfig.ts";
import { stockBikes } from "../_acervo/bikes.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import "./theme.css";

const instagram = {
  handle: "@ciclovila",
  url: "https://www.instagram.com/ciclovila/",
};

const config: StoreConfig = {
  name: "Ciclovila",
  tagline: "Bicicletas em Venda Nova do Imigrante/ES",
  logo,
  favicon,
  lineName: "Ciclovila",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Red Hat Display", serif: "Red Hat Display", display: "Red Hat Display" },
  stage: { background: "#edf2f7", ink: "#12202f" },
  showcase: "rolling",
  look: "sport",
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    heroNote: { label: "Nas montanhas capixabas", highlight: "Venda Nova/ES" },
    information: {
      ...storeAddress(
        { street: "Av. Lorenzo Zandonade", city: "Venda Nova do Imigrante/ES" },
        "Ciclovila, Av. Lorenzo Zandonade, Venda Nova do Imigrante/ES",
      ),
      ...storeWhatsapp("(28) 99947-3051"),
      email: "ciclovila@uol.com.br",
      instagram,
    },
  },
  models: [
    // Fotos do Instagram da própria loja.
    ...stockBikes(["streetgo-s17", "oxs-emtb", "triciclo-fenix"], { confirmed: true }),
    ...stockBikes(["oggi-oliva", "rava-branca", "oggi-cinza"]),
  ],
  copy: catalogCopy(
    "Ciclovila",
    "Bike, acessórios e manutenção em Venda Nova do Imigrante. Bicicletas comuns e elétricas, triciclos e tudo que você precisa para pedalar.",
  ),
};

export default config;
