import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import fullPreta from "./bikes/full-preta.webp";
import ravaLima from "./bikes/rava-lima.webp";
import caloiCarbon from "./bikes/caloi-carbon.webp";
import senseEbike from "./bikes/sense-ebike.webp";
import senseInfantil from "./bikes/sense-infantil.webp";
import "./theme.css";

const address = {
  street: "Praia de Itaparica",
  city: "Vila Velha/ES",
};
const mapQuery = encodeURIComponent(`RD Bike Shop, ${address.street}, ${address.city}`);
const contactNumber = "(27) 3063-8020";

const config: StoreConfig = {
  name: "RD Bike Shop",
  tagline: "Bicicletas, acessórios e oficina em Vila Velha",
  logo,
  favicon: logo,
  lineName: "RD",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f6f4f3", ink: "#211f22" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/rdbike.shop/",
    label: "Consultar no Instagram",
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      phone: contactNumber,
      whatsappNumber: contactNumber,
      whatsappUrl: `https://wa.me/55${contactNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "caloi-carbon",
      brand: "Caloi",
      name: "Carbon 29",
      category: "Mountain bike · Cross-country",
      image: caloiCarbon,
      palette: { surface: "#d4bda5", surfaceHi: "#ccb094", button: "#4f3b26", tint: "#ede3d9", onSurface: "#2d2116", accent: "#60472e" },
      description: "Hardtail de carbono preta com pneus de faixa bege, transmissão de uma coroa e freios a disco. Uma bike leve para treinos e provas de cross-country. Confirme a versão e o grupo com a loja.",
      specs: [
        { label: "Quadro fotografado", value: "Carbono · preto fosco" },
        { label: "Rodas", value: "Aro 29 · pneus faixa bege" },
        { label: "Transmissão", value: "Uma coroa dianteira" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "sense-ebike",
      brand: "Sense",
      name: "e-MTB Full",
      category: "Mountain bike elétrica",
      image: senseEbike,
      palette: { surface: "#a5c4d4", surfaceHi: "#94b9cc", button: "#26414f", tint: "#d9e6ed", onSurface: "#16252d", accent: "#2e5060" },
      description: "Mountain bike elétrica com suspensão total, motor central e bateria integrada ao quadro, na cor azul-gelo. Ideal para subir trilhas com assistência e descer com controle. Consulte o modelo exato e a autonomia na loja.",
      specs: [
        { label: "Tipo", value: "e-MTB full suspension" },
        { label: "Motor", value: "Central" },
        { label: "Bateria", value: "Integrada ao tubo inferior" },
        { label: "Suspensão", value: "Dianteira e traseira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "full-preta",
      brand: "Full",
      name: "Suspension Carbon",
      category: "Mountain bike · Cross-country",
      image: fullPreta,
      palette: { surface: "#b5bac5", surfaceHi: "#a6adb9", button: "#343842", tint: "#e0e2e6", onSurface: "#1d2025", accent: "#3f4550" },
      description: "Bike de suspensão total toda preta, a da campanha “A evolução não tem linha de chegada”. Quadro de carbono, aro 29 e geometria de cross-country para quem quer velocidade nas trilhas. Peça marca e versão no direct.",
      specs: [
        { label: "Quadro", value: "Carbono · preto" },
        { label: "Rodas", value: "Aro 29" },
        { label: "Suspensão", value: "Dianteira e traseira" },
        { label: "Uso", value: "Cross-country / maratona" },
      ],
    },
    {
      id: "rava-lima",
      brand: "Rava",
      name: "Hardtail Lima",
      category: "Mountain bike",
      image: ravaLima,
      palette: { surface: "#d7e198", surfaceHi: "#d0db84", button: "#4e5520", tint: "#edf1d5", onSurface: "#2c3012", accent: "#5f6827" },
      description: "MTB Rava verde-limão com suspensão dianteira, três coroas e freios a disco. Destaque da Black Friday da loja, uma ótima porta de entrada no mountain bike. Confirme preço e tamanhos disponíveis.",
      specs: [
        { label: "Cor", value: "Verde-limão com grafismos pretos" },
        { label: "Transmissão fotografada", value: "Três coroas dianteiras" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "sense-infantil",
      brand: "Sense",
      name: "Kids Areia",
      category: "Infantil",
      image: senseInfantil,
      palette: { surface: "#dbc59f", surfaceHi: "#d4b98c", button: "#554220", tint: "#f0e6d6", onSurface: "#302512", accent: "#685027" },
      description: "Bike infantil Sense cor de areia, com grafismos azuis e pretos e pneus cravados de faixa amarela. Quadro de alumínio leve para a criançada pedalar com segurança. Consulte o aro ideal para a idade.",
      specs: [
        { label: "Cor", value: "Areia com azul e preto" },
        { label: "Pneus", value: "Cravados · faixa amarela" },
        { label: "Transmissão", value: "Uma marcha" },
        { label: "Uso", value: "Criança" },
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
    aboutTitle: "RD Bike Shop",
    aboutText: "Venda de bicicletas e acessórios, com oficina especializada em revisões e manutenção. Revenda Caloi, Oggi, Scott, Sense e TSW na Praia de Itaparica, em Vila Velha.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
