import type { StoreConfig } from "../../loja/types.ts";

// Bikes: troque estes arquivos pelas suas imagens (mesmo nome = zero código).
import air from "./bikes/air.webp";
import one from "./bikes/one.webp";
import blue from "./bikes/blue.webp";
import sand from "./bikes/sand.webp";
import dusk from "./bikes/dusk.webp";

// Miniaturas das rodas no configurador.
import cincoRaios from "./rodas/cinco-raios.webp";
import classica from "./rodas/classica.webp";
import aero from "./rodas/aero.webp";
import mag from "./rodas/mag.webp";

const config: StoreConfig = {
  name: "Pliko",
  tagline: "Bikes elétricas dobráveis",
  lineName: "Fold",

  locale: "pt-BR",
  currency: "BRL",

  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#eff1f4", ink: "#0e1426" },
  autoplay: { enabled: true, idleMs: 1600 },

  models: [
    {
      id: "air",
      name: "Air",
      price: 2290,
      image: air,
      palette: {
        surface: "#6573c2",
        surfaceHi: "#7482cd",
        button: "#9ba6e3",
        tint: "#dde1f5",
        onSurface: "#f4f5fc",
        accent: "#5563b4",
      },
    },
    {
      id: "one",
      name: "One",
      price: 2480,
      image: one,
      palette: {
        surface: "#3a5eb8",
        surfaceHi: "#4c72d0",
        button: "#6e97ec",
        tint: "#d2daec",
        onSurface: "#f2f5fd",
        accent: "#3a5eb8",
      },
    },
    {
      id: "blue",
      name: "Blue",
      price: 2390,
      image: blue,
      palette: {
        surface: "#c8d5f4",
        surfaceHi: "#b6c7f0",
        button: "#2f52b0",
        tint: "#d6e0f7",
        onSurface: "#1d3378",
        accent: "#2f52b0",
      },
    },
    {
      id: "sand",
      name: "Sand",
      price: 2180,
      image: sand,
      palette: {
        surface: "#a6845b",
        surfaceHi: "#b29168",
        button: "#d0b896",
        tint: "#efe6d8",
        onSurface: "#fbf7f0",
        accent: "#8e6e48",
      },
    },
    {
      id: "dusk",
      name: "Dusk",
      price: 2560,
      image: dusk,
      palette: {
        surface: "#d8d9dc",
        surfaceHi: "#c9cbcf",
        button: "#2b2d33",
        tint: "#e1e2e5",
        onSurface: "#24262b",
        accent: "#2b2d33",
      },
    },
  ],

  parts: [
    {
      id: "rodas",
      label: "Rodas",
      icon: "wheels",
      choices: [
        { name: "Cinco raios", image: cincoRaios },
        { name: "Clássica", image: classica },
        { name: "Aero", image: aero },
        { name: "Mag", image: mag },
      ],
    },
    {
      id: "selim",
      label: "Selim",
      icon: "saddle",
      choices: [
        { name: "Cobalto", color: "#3a5eb8" },
        { name: "Preto", color: "#1b1d22" },
        { name: "Caramelo", color: "#c99a6b" },
        { name: "Creme", color: "#efe7d8" },
      ],
    },
    {
      id: "guidao",
      label: "Guidão",
      icon: "handlebar",
      choices: [
        { name: "Reto", color: "#2a2d33" },
        { name: "Riser", color: "#5b6070" },
        { name: "Cruiser", color: "#9aa0ae" },
        { name: "Drop", color: "#c9cdd6" },
      ],
    },
    {
      id: "cesta",
      label: "Cesta",
      icon: "basket",
      choices: [
        { name: "Preta", color: "#1b1d22" },
        { name: "Cobalto", color: "#3a5eb8" },
        { name: "Areia", color: "#d8c7a8" },
        { name: "Sem cesta", color: "#ffffff" },
      ],
    },
  ],

  copy: {
    navBikes: "Bikes",
    navParts: "Peças",
    navAbout: "Sobre",
    bag: "Sacola",
    price: "Preço",
    back: "Voltar",
    configureTitle: "Monte",
    configureTitleEm: "a sua bike",
    aboutTitle: "Sobre a Pliko",
    aboutText:
      "Cinco bikes elétricas dobráveis, cada uma com seu acabamento. Explore a linha e deixe do seu jeito escolhendo rodas, selim, guidão e cesta.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar pelo WhatsApp",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
