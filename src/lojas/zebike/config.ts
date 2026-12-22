import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import campaignAvatar from "./avatar-zebike.webp";
import deliveryImage from "./entrega-bike.webp";
import absoluteAzul from "./bikes/absolute-azul.webp";
import freerideLaranja from "./bikes/freeride-laranja.webp";
import gtiAzul from "./bikes/gti-azul.webp";
import oggiVelloce from "./bikes/oggi-cinza.webp";
import oggiHacker from "./bikes/oggi-oliva.webp";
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
  fonts: { sans: "Exo 2", serif: "Exo 2", display: "Exo 2" },
  stage: { background: "#f3f5f9", ink: "#1b2133" },
  autoplay: { enabled: true, idleMs: 3000 },
  catalog: {
    url: "https://www.instagram.com/ze_bike_fitness_/",
    label: "Consultar no Instagram",
    promotion: {
      heading: "Queima de",
      emphasis: "estoque",
      notice: "Prévia da campanha. Preços ilustrativos, sujeitos à confirmação na loja.",
      avatar: campaignAvatar,
      avatarSpeech: "Aproveite a nossa promoção!",
      deliveryNotice: "Buscamos e entregamos a sua bike na sua residência,",
      deliveryHighlight: "venha para a Zé Bike!",
      deliveryImage,
    },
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
      offer: { originalPrice: 2299, salePrice: 1699 },
      palette: { surface: "#ffc188", surfaceHi: "#ffb270", button: "#ff861c", tint: "#fff0e2", onSurface: "#302013", accent: "#ab4800" },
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
      offer: { originalPrice: 2499, salePrice: 1899 },
      palette: { surface: "#d5f591", surfaceHi: "#c5ed73", button: "#b6ed25", tint: "#eff9da", onSurface: "#253309", accent: "#486700" },
      description: "Viking X cinza-grafite com pneus verde-neon, aros VMAXX e manopla verde. Um visual que aparece de longe, com suspensão Absolute e freios a disco. Monte a sua com as cores de pneu da loja.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Pneus", value: "Verde-neon" },
        { label: "Aros", value: "VMAXX" },
        { label: "Suspensão", value: "Absolute · dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "oggi-velloce-disc",
      brand: "Oggi",
      name: "Velloce Disc",
      category: "Estrada",
      image: oggiVelloce,
      offer: { originalPrice: 4999, salePrice: 3799 },
      palette: { surface: "#bbc6d3", surfaceHi: "#aab8c7", button: "#36455d", tint: "#e3e8ee", onSurface: "#1c293b", accent: "#3f526a" },
      description: "Bike de estrada grafite com guidão curvo, que permite variar a posição das mãos em treinos e passeios no asfalto.",
      specs: [
        { label: "Cor", value: "Grafite" },
        { label: "Guidão", value: "Curvo de estrada" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "oggi-hacker-sport",
      brand: "Oggi",
      name: "Hacker Sport",
      category: "Mountain bike",
      image: oggiHacker,
      offer: { originalPrice: 2799, salePrice: 1999 },
      palette: { surface: "#c8d2a5", surfaceHi: "#b4c18e", button: "#3a482a", tint: "#e7ebda", onSurface: "#232e17", accent: "#465831" },
      description: "Mountain bike verde-oliva com grafismos laranja, suspensão dianteira e pneus cravados para pedais na cidade e em estradas de terra.",
      specs: [
        { label: "Cor", value: "Verde-oliva com grafismos laranja" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "absolute-azul",
      brand: "Absolute",
      name: "MTB Azul",
      category: "Mountain bike · Cross-country",
      image: absoluteAzul,
      offer: { originalPrice: 3299, salePrice: 2499 },
      palette: { surface: "#b5c7ed", surfaceHi: "#a1b7e4", button: "#30477e", tint: "#e0e8f7", onSurface: "#233454", accent: "#344c85" },
      description: "Mountain bike com quadro azul e prata, transmissão de uma coroa e pneus Pirelli Scorpion XC RC na montagem fotografada.",
      specs: [
        { label: "Pneus fotografados", value: "Pirelli Scorpion XC RC" },
        { label: "Transmissão fotografada", value: "Uma coroa dianteira" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freio dianteiro", value: "A disco" },
      ],
    },
    {
      id: "gti-azul",
      brand: "GTI",
      name: "Azul-marinho",
      category: "Mountain bike",
      image: gtiAzul,
      offer: { originalPrice: 1899, salePrice: 1399 },
      palette: { surface: "#b2c5d9", surfaceHi: "#9eb5ce", button: "#233c57", tint: "#e0e8f0", onSurface: "#192b41", accent: "#2e4967" },
      description: "Mountain bike azul-marinho com grafismos claros, suspensão dianteira e pneus cravados. A montagem fotografada tem três coroas dianteiras.",
      specs: [
        { label: "Cor", value: "Azul-marinho" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Transmissão fotografada", value: "Três coroas dianteiras" },
        { label: "Freio dianteiro", value: "A disco" },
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
