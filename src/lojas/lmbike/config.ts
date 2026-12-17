import type { StoreConfig } from "../../loja/types.ts";
import avatar from "./boneco-lmbike.png";
import banner from "./banner-mtb.jpg";
import logo from "./logo.webp";
import alternateLogo from "./logo-claro.jpg";
import absoluteAzul from "./bikes/absolute-azul.webp";
import oggiHacker from "./bikes/oggi-oliva.webp";
import oggiVelloce from "./bikes/oggi-cinza.webp";
import ravaLite from "./bikes/rava-lite.webp";
import ravaNazca from "./bikes/rava-branca.webp";
import ravaTurquesa from "./bikes/rava-turquesa.webp";
import "./theme.css";

const address = {
  street: "Rua Clodoaldo Machado, Degredo",
  city: "São João da Barra/RJ",
  postalCode: "28200-000",
};
const mapQuery = encodeURIComponent(`${address.street}, ${address.city}, CEP ${address.postalCode}`);
const whatsappNumber = "(22) 99783-3877";

const config: StoreConfig = {
  name: "LM Bike",
  tagline: "Oficina especializada e catálogo de bicicletas",
  logo,
  alternateLogo,
  favicon: logo,
  lineName: "LM",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader", display: "Exo 2" },
  stage: { background: "#f7f4ef", ink: "#242022" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/lmbike1/",
    label: "Consultar no Instagram",
    banner,
    information: {
      greeting: { message: "Fala, bikes!", avatar },
      whatsappIconOnly: true,
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      email: "lmbikes2016@gmail.com",
      whatsappNumber,
      whatsappUrl: `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "oggi-hacker-sport",
      brand: "Oggi",
      name: "Hacker Sport",
      category: "Mountain bike",
      image: oggiHacker,
      palette: { surface: "#c8d2a5", surfaceHi: "#b4c18e", button: "#3a482a", tint: "#e7ebda", onSurface: "#232e17", accent: "#465831" },
      description: "Mountain bike verde-oliva com grafismos laranja, indicada para pedais na cidade e estradas de terra. A transmissão Shimano de 21 marchas oferece opções para subidas e trechos planos.",
      specs: [
        { label: "Quadro", value: "Alumínio 6061 T6" },
        { label: "Rodas e pneus", value: "Aro 29 · 29 × 2,10″" },
        { label: "Transmissão", value: "Shimano 3 × 7" },
        { label: "Suspensão dianteira", value: "100 mm de curso" },
        { label: "Freios", value: "Disco mecânico · 160 mm" },
      ],
    },
    {
      id: "oggi-velloce-disc",
      brand: "Oggi",
      name: "Velloce Disc",
      category: "Estrada",
      image: oggiVelloce,
      palette: { surface: "#bbc6d3", surfaceHi: "#aab8c7", button: "#36455d", tint: "#e3e8ee", onSurface: "#1c293b", accent: "#3f526a" },
      description: "Bike de estrada grafite com guidão curvo, que oferece diferentes posições para as mãos. A versão 2025 combina garfo de carbono e pneus de 32 mm, adequados a treinos e passeios no asfalto.",
      specs: [
        { label: "Quadro", value: "Alumínio" },
        { label: "Garfo", value: "Oggi Carbon Racing" },
        { label: "Transmissão", value: "Shimano Claris · 2 × 8" },
        { label: "Pneus", value: "700 × 32C" },
        { label: "Freios", value: "Disco Shimano Claris" },
      ],
    },
    {
      id: "rava-turquesa",
      brand: "Rava",
      name: "MTB Turquesa",
      category: "Mountain bike",
      image: ravaTurquesa,
      palette: { surface: "#aedfd9", surfaceHi: "#98d0c9", button: "#1e5354", tint: "#ddf0ec", onSurface: "#153b3b", accent: "#245858" },
      description: "MTB turquesa com suspensão dianteira e pneus cravados. A pintura e os grafismos se parecem com os do quadro Rava Cave 29 na cor Holográfico/Verde. Confirme a versão do quadro e o número de marchas com a oficina.",
      specs: [
        { label: "Cor", value: "Turquesa com grafismos iridescentes" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Transmissão fotografada", value: "Câmbios dianteiro e traseiro" },
        { label: "Freio dianteiro", value: "A disco" },
      ],
    },
    {
      id: "rava-nazca",
      brand: "Rava",
      name: "Nazca 12V",
      category: "Mountain bike · Cross-country",
      image: ravaNazca,
      palette: { surface: "#efc2b5", surfaceHi: "#e6ad9f", button: "#882f20", tint: "#f9e7e0", onSurface: "#46231c", accent: "#8d3223" },
      description: "MTB branca e vermelha com pneus de faixa bege e suspensão só na dianteira. A Nazca 12V usa uma coroa para simplificar as trocas de marcha em trilhas e estradões.",
      specs: [
        { label: "Quadro", value: "Alumínio 6061 · Boost" },
        { label: "Transmissão", value: "Shimano Deore · 1 × 12" },
        { label: "Suspensão dianteira", value: "SR Suntour XCM32 · 100 mm" },
        { label: "Freios", value: "Disco hidráulico Shimano MT200" },
        { label: "Pneus", value: "Arisun Mount Bona · 29 × 2,35″" },
      ],
    },
    {
      id: "absolute-azul",
      brand: "Absolute",
      name: "MTB Azul",
      category: "Mountain bike · Cross-country",
      image: absoluteAzul,
      palette: { surface: "#b5c7ed", surfaceHi: "#a1b7e4", button: "#30477e", tint: "#e0e8f7", onSurface: "#233454", accent: "#344c85" },
      description: "A montagem da foto combina quadro azul e prata, transmissão de uma coroa e pneus Pirelli Scorpion XC RC, desenvolvidos para cross-country. Consulte a oficina para confirmar a versão do quadro e do grupo.",
      specs: [
        { label: "Pneus fotografados", value: "Pirelli Scorpion XC RC" },
        { label: "Transmissão fotografada", value: "Uma coroa dianteira" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freio dianteiro", value: "A disco" },
      ],
    },
    {
      id: "rava-lite",
      brand: "Rava",
      name: "Lite 2025",
      category: "Mobilidade elétrica",
      image: ravaLite,
      palette: { surface: "#dfcbb5", surfaceHi: "#d3bda4", button: "#523d2b", tint: "#f0e7dc", onSurface: "#35291e", accent: "#61482f" },
      description: "Modelo elétrico de quadro baixo, com cesta dianteira, bagageiro traseiro e paralamas para deslocamentos urbanos. A Rava estima de 25 a 30 km de autonomia para a versão 2025.",
      specs: [
        { label: "Motor", value: "800 W" },
        { label: "Bateria removível", value: "Chumbo-ácido · 48 V / 12 Ah" },
        { label: "Rodas e pneus", value: "Aro 24 · 24 × 2,125″" },
        { label: "Freios", value: "A tambor" },
        { label: "Bagagem", value: "Cesta dianteira e bagageiro traseiro" },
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
    aboutTitle: "LM Bike",
    aboutText: "Oficina especializada em bicicletas. No catálogo você encontra mountain bikes, uma bike de estrada e um modelo elétrico para a cidade.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
