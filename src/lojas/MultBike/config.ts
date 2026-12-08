import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import trinity from "./bikes/trinity-m1.webp";
import southRosa from "./bikes/south-rosa.webp";
import southHunter from "./bikes/south-hunter.webp";
import thor from "./bikes/thor-mtb.webp";
import evoloBranca from "./bikes/evolo-branca.webp";
import evoloRosa from "./bikes/evolo-rosa.webp";
import evoloPreta from "./bikes/evolo-preta.webp";
import cairu from "./bikes/cairu-star.webp";
import "./theme.css";

const instagramUrl = "https://www.instagram.com/multbike__/";

const config: StoreConfig = {
  name: "Mult Bike Campos",
  tagline: "Bicicletas e mobilidade elétrica em Campos dos Goytacazes",
  logo,
  favicon: logo,
  lineName: "Mult Bike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f3f5ec", ink: "#172213" },
  autoplay: { enabled: true, idleMs: 7000 },
  catalog: {
    url: instagramUrl,
    label: "Ver no Instagram",
    information: {
      street: "Av. José Alves de Azevedo, 214",
      city: "Campos dos Goytacazes/RJ",
      postalCode: "28025-496",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mult+Bike+Campos+Av.+Jos%C3%A9+Alves+de+Azevedo+214+Campos+dos+Goytacazes+RJ",
      openingHours: "[HORÁRIO A CONFIRMAR]",
      whatsappUrl: "https://wa.me/5522996051850",
    },
  },
  models: [
    {
      id: "trinity-m1",
      brand: "Trinity",
      name: "M1 Tank",
      category: "Mobilidade elétrica",
      image: trinity,
      palette: { surface: "#c9ed76", surfaceHi: "#b6d960", button: "#345320", tint: "#e4f1ca", onSurface: "#192713", accent: "#365620" },
      description: "Modelo elétrico de plataforma baixa, com cesta dianteira de metal e farol integrado. Tem assento traseiro com encosto e suspensão dianteira e traseira.",
      specs: [
        { label: "Motor", value: "600 W" },
        { label: "Iluminação", value: "Farol dianteiro" },
        { label: "Bagagem", value: "Cesta metálica" },
        { label: "Assento traseiro", value: "Com encosto" },
      ],
    },
    {
      id: "south-rosa",
      brand: "South",
      name: "Love Girl",
      category: "Passeio",
      image: southRosa,
      palette: { surface: "#f5c4d9", surfaceHi: "#e7a7c4", button: "#8e2355", tint: "#f7e0eb", onSurface: "#42152e", accent: "#8e2355" },
      description: "A South rosa reúne cesta dianteira e bagageiro traseiro. Os paralamas acompanham a cor do quadro, e a proteção de corrente tem grafismos próprios da linha.",
      specs: [
        { label: "Cor", value: "Rosa-pink" },
        { label: "Bagagem", value: "Cesta e bagageiro" },
        { label: "Transmissão fotografada", value: "Sem câmbio externo" },
        { label: "Proteção", value: "Paralamas e cobre-corrente" },
      ],
    },
    {
      id: "south-hunter",
      brand: "South",
      name: "Hunter",
      category: "Urbana",
      image: southHunter,
      palette: { surface: "#c0caff", surfaceHi: "#aebbf3", button: "#263b93", tint: "#dce3fa", onSurface: "#182449", accent: "#263b93" },
      description: "A Hunter tem quadro azul com detalhes verdes, garfo rígido e guidão reto. A transmissão com marchas permite variar o ritmo em trechos planos e subidas.",
      specs: [
        { label: "Cor", value: "Azul com verde" },
        { label: "Freios", value: "V-brake" },
        { label: "Garfo", value: "Rígido" },
        { label: "Transmissão", value: "Câmbio dianteiro e traseiro" },
      ],
    },
    {
      id: "thor-mtb",
      brand: "Thor",
      name: "MTB",
      category: "Mountain bike",
      image: thor,
      palette: { surface: "#b5e8ab", surfaceHi: "#a0d796", button: "#265830", tint: "#ddf0d7", onSurface: "#1d3323", accent: "#265830" },
      description: "Mountain bike de quadro preto com grafismos verdes e azuis. A suspensão dianteira e os pneus cravados são características visíveis da montagem fotografada.",
      specs: [
        { label: "Rodas", value: "Aro 29" },
        { label: "Suspensão dianteira", value: "Garfo Evolo" },
        { label: "Freio dianteiro", value: "A disco" },
        { label: "Pneus", value: "Cravados com faixa marrom" },
      ],
    },
    {
      id: "evolo-branca",
      brand: "Evolo",
      name: "Branca",
      category: "Mountain bike",
      image: evoloBranca,
      palette: { surface: "#66766b", surfaceHi: "#778980", button: "#304137", tint: "#dfe9e0", onSurface: "#ffffff", accent: "#3e5847" },
      description: "Quadro branco com grafismos vermelhos, suspensão dianteira preta e pneus cravados. A montagem fotografada tem freio a disco na frente e transmissão com marchas.",
      specs: [
        { label: "Cor", value: "Branco e vermelho" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freio dianteiro", value: "A disco" },
        { label: "Transmissão", value: "Com marchas" },
      ],
    },
    {
      id: "evolo-rosa",
      brand: "Evolo",
      name: "Rosa",
      category: "Mountain bike",
      image: evoloRosa,
      palette: { surface: "#f1bfd0", surfaceHi: "#e3a5bd", button: "#7e264c", tint: "#f5e0ea", onSurface: "#40192d", accent: "#7e264c" },
      description: "A Evolo rosa tem quadro com tubo superior mais baixo, grafismos brancos e componentes pretos. A suspensão dianteira acompanha os pneus cravados.",
      specs: [
        { label: "Cor", value: "Rosa com branco" },
        { label: "Quadro", value: "Tubo superior rebaixado" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Transmissão", value: "Com marchas" },
      ],
    },
    {
      id: "evolo-preta",
      brand: "Evolo",
      name: "Preta",
      category: "Mountain bike",
      image: evoloPreta,
      palette: { surface: "#f2c8ac", surfaceHi: "#e8b798", button: "#8c3924", tint: "#f4e2d7", onSurface: "#4a291d", accent: "#843724" },
      description: "Quadro preto com grafismos em vermelho-alaranjado, garfo de suspensão Evolo e pneus cravados. A montagem da foto tem transmissão com marchas.",
      specs: [
        { label: "Cor", value: "Preto e vermelho" },
        { label: "Suspensão dianteira", value: "Garfo Evolo" },
        { label: "Transmissão", value: "Com marchas" },
        { label: "Pneus", value: "Cravados" },
      ],
    },
    {
      id: "cairu-star",
      brand: "Cairu",
      name: "Star Girl",
      category: "Infantil · passeio",
      image: cairu,
      palette: { surface: "#e9bce4", surfaceHi: "#dba4d9", button: "#742b6b", tint: "#f1def0", onSurface: "#401d3c", accent: "#742b6b" },
      description: "Modelo infantil de passeio com quadro rosa, detalhes azuis e cesta dianteira. A versão Star Girl aro 20 tem quadro e garfo de aço carbono e freios V-brake.",
      specs: [
        { label: "Rodas", value: "Aro 20" },
        { label: "Quadro e garfo", value: "Aço carbono" },
        { label: "Freios", value: "V-brake" },
        { label: "Bagagem", value: "Cesta dianteira" },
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
    aboutTitle: "Mult Bike Campos",
    aboutText: "Bicicletas de passeio, modelos infantis, mountain bikes e mobilidade elétrica em Campos dos Goytacazes, RJ.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
