import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import vikingXTuff from "./bikes/viking-x-tuff.webp";
import mtbAro29 from "./bikes/mtb-aro29.webp";
import "./theme.css";

const address = {
  street: "Travessa Joaquim Tavares, 70 · Aterrado",
  city: "Volta Redonda/RJ",
};
const mapQuery = encodeURIComponent(`${address.street.replace(" · ", ", ")}, ${address.city}`);
const whatsappNumber = "(24) 99334-2812";

const config: StoreConfig = {
  name: "Casa do Ciclista",
  tagline: "Bicicletaria e mobilidade elétrica em Volta Redonda",
  logo,
  favicon: logo,
  lineName: "Casa",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f6f4f3", ink: "#221f21" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/casadociclistavr/",
    label: "Consultar no Instagram",
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      openingHours: "Segunda a sexta: 8h às 18h\nSábado: 8h às 13h\nDomingo: fechado",
      phone: "(24) 3026-4444",
      email: "casadociclistavr@hotmail.com",
      whatsappNumber,
      whatsappUrl: `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "viking-x-tuff",
      brand: "Viking X",
      name: "Tuff 25",
      category: "Freeride",
      image: vikingXTuff,
      palette: { surface: "#98c3e1", surfaceHi: "#84b7db", button: "#203f55", tint: "#d5e5f1", onSurface: "#122430", accent: "#274d68" },
      description: "Freeride branca e azul-marinho com pneus azuis, aros VMAXX e suspensão Absolute. Robusta e estilosa, feita para manobras e para chamar atenção na rua. Veja as outras cores na loja.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Pneus", value: "Azuis" },
        { label: "Aros", value: "VMAXX" },
        { label: "Suspensão", value: "Absolute · dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "mtb-aro29",
      brand: "MTB",
      name: "Aro 29",
      category: "Mountain bike",
      image: mtbAro29,
      palette: { surface: "#db9fa4", surfaceHi: "#d48c92", button: "#552025", tint: "#f0d6d8", onSurface: "#301215", accent: "#68272d" },
      description: "Mountain bike preta e vermelha aro 29, com pneus de faixa bege, suspensão dianteira e freios a disco. Boa para trilha e para o dia a dia. Pergunte as marcas e tamanhos disponíveis na loja.",
      specs: [
        { label: "Rodas", value: "Aro 29 · pneus faixa bege" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
        { label: "Cor", value: "Preta com vermelho" },
      ],
    },
  ],
  parts: [],
  copy: {
    navBikes: "Bikes",
    navParts: "Ficha técnica",
    navAbout: "Sobre",
    bag: "Sacola",
    price: "Preço",
    back: "Voltar",
    configureTitle: "Detalhes",
    configureTitleEm: "da bike",
    aboutTitle: "Casa do Ciclista",
    aboutText: "Bicicletaria no Aterrado, em Volta Redonda: bicicletas, elétricas, peças e manutenção. Serviço de leva e traz e troca da sua bike seminova por uma nova, mediante avaliação.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
