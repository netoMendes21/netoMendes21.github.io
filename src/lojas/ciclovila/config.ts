import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import streetgoS17 from "./bikes/streetgo-s17.webp";
import oxsEmtb from "./bikes/oxs-emtb.webp";
import tricicloFenix from "./bikes/triciclo-fenix.webp";
import "./theme.css";

const address = {
  street: "Av. Lorenzo Zandonade",
  city: "Venda Nova do Imigrante/ES",
};
const mapQuery = encodeURIComponent(`Ciclovila, ${address.street}, ${address.city}`);
const whatsappNumber = "(28) 99947-3051";

const config: StoreConfig = {
  name: "Ciclovila",
  tagline: "Tudo que você precisa para pedalar em Venda Nova do Imigrante",
  logo,
  favicon: logo,
  lineName: "Ciclovila",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f2f5f8", ink: "#1a2230" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/ciclovila/",
    label: "Consultar no Instagram",
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      email: "ciclovila@uol.com.br",
      whatsappNumber,
      whatsappUrl: `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "streetgo-s17",
      brand: "StreetGo",
      name: "S17",
      category: "Bicicleta elétrica · Fat",
      image: streetgoS17,
      palette: { surface: "#d1b7a9", surfaceHi: "#c8aa98", button: "#4c3629", tint: "#ebe1db", onSurface: "#2b1e17", accent: "#5d4232" },
      description: "E-bike preta estilo moto, com banco longo de couro marrom, bateria no tanque, farol redondo e pneus fat. Estilo e conforto para rodar pelas estradas da região. A StreetGo é habilitada no programa Move Brasil.",
      specs: [
        { label: "Estilo", value: "Moto retrô" },
        { label: "Rodas", value: "Aro 20 · pneus fat" },
        { label: "Banco", value: "Longo · couro marrom" },
        { label: "Freios", value: "A disco" },
        { label: "Programa", value: "Habilitada no Move Brasil" },
      ],
    },
    {
      id: "oxs-emtb",
      brand: "OXS",
      name: "e-MTB",
      category: "Mountain bike elétrica",
      image: oxsEmtb,
      palette: { surface: "#b3bbc7", surfaceHi: "#a4aebc", button: "#323943", tint: "#dfe2e7", onSurface: "#1c2026", accent: "#3d4652" },
      description: "Mountain bike elétrica preta aro 29, com bateria no tubo inferior, suspensão dianteira e freios a disco. Assistência para encarar as subidas das montanhas capixabas. Consulte autonomia e tamanhos na loja.",
      specs: [
        { label: "Rodas", value: "Aro 29" },
        { label: "Bateria", value: "No tubo inferior" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "triciclo-fenix",
      brand: "Fenix",
      name: "Triciclo Elétrico",
      category: "Mobilidade elétrica",
      image: tricicloFenix,
      palette: { surface: "#b7bec2", surfaceHi: "#aab2b6", button: "#363c3f", tint: "#e1e4e5", onSurface: "#1e2224", accent: "#42494d" },
      description: "Triciclo elétrico cinza com banco com encosto e braços, cesta dianteira e baú traseiro. Estável nas três rodas, é uma opção para quem quer se locomover com segurança e conforto.",
      specs: [
        { label: "Rodas", value: "Três" },
        { label: "Banco", value: "Com encosto e braços" },
        { label: "Bagagem", value: "Cesta dianteira e baú traseiro" },
        { label: "Acessórios", value: "Retrovisores" },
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
    aboutTitle: "Ciclovila",
    aboutText: "Bike, acessórios e manutenção em Venda Nova do Imigrante. Bicicletas comuns e elétricas, triciclos e tudo que você precisa para pedalar.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
