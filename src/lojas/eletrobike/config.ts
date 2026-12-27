import type { CatalogBikeColor, StoreConfig } from "../../loja/types.ts";
import {
  catalogCopy,
  colorOptions,
  storeAddress,
  storeWhatsapp,
} from "../../loja/catalogConfig.ts";
import logo from "./logo.webp";
import favicon from "./favicon.webp";
import gtaCamaleao from "./bikes/gta-camaleao.webp";
import gtaRebel from "./bikes/gta-rebel-verde.webp";
import ravaLite from "./bikes/rava-lite.webp";
import tswShimano from "./bikes/tsw-vermelha-azul.webp";
import gtiPreta from "./bikes/gti-preta.webp";
import passionCreme from "./bikes/passion-creme.webp";
import "./theme.css";

const instagram = {
  handle: "@eletrobike_oficial",
  url: "https://www.instagram.com/eletrobike_oficial/",
};

/** Cada modelo tem uma cor fotografada. Com `wheels`, as rodas giram quando a bike anda. */
const photo = (
  name: string,
  image: string,
  frame: Omit<NonNullable<CatalogBikeColor["photoFrame"]>, "wheelBottom">,
  illustrative?: boolean,
) => colorOptions([{ name, image, photoFrame: { ...frame, wheelBottom: 0.994 }, illustrative }]);

const config: StoreConfig = {
  name: "EletroBike",
  tagline: "Bicicletas e elétricas no Centro de Campos",
  logo,
  favicon,
  lineName: "EletroBike",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Saira", serif: "Saira", display: "Saira" },
  stage: { background: "#eceef0", ink: "#17191c" },
  showcase: "rolling",
  look: "sport",
  // 2 s parada + 1 s de movimento: troca a cada 3 segundos.
  autoplay: { enabled: true, idleMs: 2000 },
  catalog: {
    url: instagram.url,
    label: "Consultar no Instagram",
    // Condição divulgada nas legendas da loja. Preços ficam sob consulta.
    heroNote: { label: "No cartão", highlight: "Até 12x sem juros" },
    information: {
      ...storeAddress(
        {
          street: "Av. Dr. José Alves de Azevedo, 219, Loja E/F · Centro",
          city: "Campos dos Goytacazes/RJ, ao lado da Águas do Paraíba",
        },
        "Av. Dr. José Alves de Azevedo, 219, Centro, Campos dos Goytacazes/RJ",
      ),
      instagram,
      ...storeWhatsapp("(22) 99911-0049"),
    },
  },
  models: [
    {
      id: "gta-camaleao",
      brand: "GTA",
      name: "Camaleão",
      category: "Freeride · Aro 26",
      ...photo("Camaleão, roxo e vermelho", gtaCamaleao, {
        wheelSpan: 0.981,
        wheelCenter: 0.4998,
        wheels: [
          [0.2038, 0.6989, 0.1945, 0.2947],
          [0.8023, 0.6992, 0.188, 0.2948],
        ],
      }),
      palette: {
        surface: "#d9a3cf",
        surfaceHi: "#cd8fc1",
        button: "#6d1d63",
        tint: "#f3e3f0",
        onSurface: "#2f0d2b",
        accent: "#7d2272",
      },
      description:
        "Freeride com pintura camaleão, que muda entre roxo, vermelho e azul conforme a luz. Quadro baixo, suspensão dianteira e freios a disco.",
      specs: [
        { label: "Rodas", value: "Aro 26" },
        { label: "Aros", value: "Brutus" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "rava-lite",
      brand: "Rava",
      name: "Lite",
      category: "Elétrica · Aro 24",
      ...photo("Preta", ravaLite, { wheelSpan: 0.9067, wheelCenter: 0.5 }, true),
      palette: {
        surface: "#b9bfc6",
        surfaceHi: "#a9b0b8",
        button: "#2f353c",
        tint: "#e2e5e8",
        onSurface: "#1b1f24",
        accent: "#3d454e",
      },
      description:
        "Elétrica de quadro baixo, fácil de subir e descer, com cesta na frente e bagageiro atrás para o dia a dia na cidade. Consulte autonomia, ano e cores na loja.",
      specs: [
        { label: "Tipo", value: "Bicicleta elétrica" },
        { label: "Rodas", value: "Aro 24" },
        { label: "Quadro", value: "Baixo" },
        { label: "Bagagem", value: "Cesta e bagageiro" },
      ],
    },
    {
      id: "gta-rebel",
      brand: "GTA",
      name: "Rebel",
      category: "Freeride · Aro 26",
      ...photo("Verde-neon", gtaRebel, {
        wheelSpan: 0.981,
        wheelCenter: 0.5002,
        wheels: [
          [0.1998, 0.7183, 0.1901, 0.2746],
          [0.8005, 0.7196, 0.1902, 0.2744],
        ],
      }),
      palette: {
        surface: "#b7ec98",
        surfaceHi: "#a3e27f",
        button: "#2d6a12",
        tint: "#e8f8df",
        onSurface: "#16330a",
        accent: "#2f6d14",
      },
      description:
        "Freeride verde-neon do quadro às manoplas, com aros na mesma cor. Tem suspensão dianteira e freios a disco.",
      specs: [
        { label: "Rodas", value: "Aro 26" },
        { label: "Aros", value: "Verdes, adesivo Freeride" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "tsw-shimano",
      brand: "TSW",
      name: "Shimano",
      category: "Mountain bike · Aro 29",
      ...photo("Vermelha e azul", tswShimano, {
        wheelSpan: 0.9795,
        wheelCenter: 0.5,
        wheels: [
          [0.2071, 0.7042, 0.1968, 0.2897],
          [0.7946, 0.7053, 0.1952, 0.2887],
        ],
      }),
      palette: {
        surface: "#f0aaa7",
        surfaceHi: "#e89490",
        button: "#25345f",
        tint: "#fae4e3",
        onSurface: "#3a1110",
        accent: "#2b3c6d",
      },
      description:
        "Mountain bike aro 29 com transmissão Shimano, para o asfalto e a estrada de terra. Consulte tamanhos de quadro e número de marchas na loja.",
      specs: [
        { label: "Rodas", value: "Aro 29" },
        { label: "Transmissão", value: "Shimano" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "gti-aro29",
      brand: "GTI",
      name: "Aro 29",
      category: "Mountain bike · Aro 29",
      ...photo("Preta e dourada", gtiPreta, {
        wheelSpan: 0.9486,
        wheelCenter: 0.4999,
        wheels: [
          [0.2132, 0.7123, 0.1876, 0.2788],
          [0.7847, 0.7158, 0.1895, 0.2782],
        ],
        rearRack: [331, 356],
      }),
      palette: {
        surface: "#e6cd92",
        surfaceHi: "#dcbe77",
        button: "#5f4708",
        tint: "#f7efdc",
        onSurface: "#32260a",
        accent: "#6b500b",
      },
      description:
        "Aro 29 com bagageiro traseiro, suspensão dianteira e freios a disco. A montagem pode variar: pergunte também pela versão com freios hidráulicos e transmissão 1x12.",
      specs: [
        { label: "Rodas", value: "Aro 29" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
        { label: "Bagagem", value: "Bagageiro traseiro" },
      ],
    },
    {
      id: "passion-aro26",
      brand: "Passion",
      name: "Aro 26",
      category: "Urbana · Aro 26",
      ...photo("Creme", passionCreme, { wheelSpan: 0.96, wheelCenter: 0.5 }),
      palette: {
        surface: "#ebd8bb",
        surfaceHi: "#e0c8a3",
        button: "#7a3d1e",
        tint: "#f8f0e3",
        onSurface: "#3a2413",
        accent: "#874522",
      },
      description:
        "Urbana de quadro baixo com cesta e cadeirinha infantil na montagem fotografada. Confirme na loja quais acessórios acompanham a bike.",
      specs: [
        { label: "Rodas", value: "Aro 26" },
        { label: "Quadro", value: "Baixo" },
        { label: "Paralamas", value: "Dianteiro e traseiro" },
        { label: "Na foto", value: "Cesta e cadeirinha infantil" },
      ],
    },
  ],
  copy: catalogCopy(
    "EletroBike",
    "Loja de bicicletas e elétricas no Centro de Campos dos Goytacazes.",
  ),
};

export default config;
