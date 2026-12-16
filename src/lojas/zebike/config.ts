import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import freerideLaranja from "./bikes/freeride-laranja.webp";
import vikingFlame from "./bikes/viking-flame.webp";
import "./theme.css";

const address = {
  street: "Av. Alberto Torres, 134 · Centro",
  city: "Campos dos Goytacazes/RJ",
};
const mapQuery = encodeURIComponent(`${address.street.replace(" · ", ", ")}, ${address.city}`);
const whatsappNumber = "(22) 99882-2868";

const config: StoreConfig = {
  name: "Zé Bike",
  tagline: "Bicicletas e equipamentos fitness no Centro de Campos",
  logo,
  favicon: logo,
  lineName: "Zé",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f3f5f9", ink: "#1b2133" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/ze_bike_fitness_/",
    label: "Consultar no Instagram",
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      whatsappNumber,
      whatsappUrl: `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "freeride-laranja",
      brand: "Viking X",
      name: "Laranja",
      category: "Freeride",
      image: freerideLaranja,
      palette: { surface: "#e1b798", surfaceHi: "#dba984", button: "#553620", tint: "#f1e1d5", onSurface: "#301f12", accent: "#684227" },
      description: "Freeride laranja com aros roxos, suspensão Absolute e freios a disco, a bike da promoção no vídeo do Zé. Cores fortes e quadro robusto para quem curte manobra. Consulte o preço da promoção no WhatsApp.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Aros", value: "Roxos" },
        { label: "Suspensão", value: "Absolute · dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "viking-flame",
      brand: "Viking X",
      name: "Flame",
      category: "Freeride",
      image: vikingFlame,
      palette: { surface: "#bde198", surfaceHi: "#b0db84", button: "#3b5520", tint: "#e3f1d5", onSurface: "#213012", accent: "#476827" },
      description: "Viking X cinza-grafite com pneus verde-neon, aros VMAXX e manopla verde. Um visual que aparece de longe, com suspensão Absolute e freios a disco. Monte a sua com as cores de pneu da loja.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Pneus", value: "Verde-neon" },
        { label: "Aros", value: "VMAXX" },
        { label: "Suspensão", value: "Absolute · dianteira" },
        { label: "Freios", value: "A disco" },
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
    aboutTitle: "Zé Bike",
    aboutText: "Revenda e manutenção de bicicletas no Centro de Campos dos Goytacazes. Revenda autorizada Oggi e Movement Fitness, com pneus coloridos, peças e acessórios.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
