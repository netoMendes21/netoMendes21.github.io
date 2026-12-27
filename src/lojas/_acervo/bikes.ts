/**
 * Acervo: bikes prontas para usar em qualquer loja, com foto, ficha e rodas já medidas.
 * As lojas escolhem pelo nome, em `stockBikes([...])`. Para trocar uma bike de uma
 * loja, troque o nome na lista do `config.ts` dela.
 */
import type { CatalogBike, CatalogBikeColor } from "../../loja/types.ts";
import { colorOptions } from "../../loja/catalogConfig.ts";
import gtiPreta from "./bikes/gti-preta.webp";
import gtiAzul from "./bikes/gti-azul.webp";
import gtaCamaleao from "./bikes/gta-camaleao.webp";
import gtaRebelVerde from "./bikes/gta-rebel-verde.webp";
import tswVermelhaAzul from "./bikes/tsw-vermelha-azul.webp";
import passionCreme from "./bikes/passion-creme.webp";
import oggiOliva from "./bikes/oggi-oliva.webp";
import oggiCinza from "./bikes/oggi-cinza.webp";
import absoluteAzul from "./bikes/absolute-azul.webp";
import ravaBranca from "./bikes/rava-branca.webp";
import ravaTurquesa from "./bikes/rava-turquesa.webp";
import ravaLite from "./bikes/rava-lite.webp";
import vikingFlame from "./bikes/viking-flame.webp";
import vikingXTuff from "./bikes/viking-x-tuff.webp";
import freerideLaranja from "./bikes/freeride-laranja.webp";
import freerideRoxa from "./bikes/freeride-roxa.webp";
import mtbAro29 from "./bikes/mtb-aro29.webp";
import oxsEmtb from "./bikes/oxs-emtb.webp";
import streetgoS17 from "./bikes/streetgo-s17.webp";
import v8Pro from "./bikes/v8-pro.webp";
import v29Pro from "./bikes/v29-pro.webp";
import caloiMobylette from "./bikes/caloi-mobylette.webp";
import scooterRetro from "./bikes/scooter-retro.webp";
import trinityM1 from "./bikes/trinity-m1.webp";
import tricicloFenix from "./bikes/triciclo-fenix.webp";
import wehawk01 from "./bikes/wehawk-01.webp";
import evoloBranca from "./bikes/evolo-branca.webp";
import evoloPreta from "./bikes/evolo-preta.webp";
import evoloRosa from "./bikes/evolo-rosa.webp";
import thorMtb from "./bikes/thor-mtb.webp";
import southHunter from "./bikes/south-hunter.webp";
import southRosa from "./bikes/south-rosa.webp";
import cairuStar from "./bikes/cairu-star.webp";
import infantilRosa from "./bikes/infantil-rosa.webp";
import queenTitanBranca from "./bikes/queen-titan-branca.webp";
import queenTitanLaranja from "./bikes/queen-titan-laranja.webp";
import kswXlt from "./bikes/ksw-xlt.webp";
import cannondaleTrail from "./bikes/cannondale-trail.webp";
import sunpeedTriton from "./bikes/sunpeed-triton.webp";
import sunpeedAstro from "./bikes/sunpeed-astro.webp";
import giosFrx from "./bikes/gios-frx.webp";
import alfameqFuria from "./bikes/alfameq-furia.webp";
import nosterAro29 from "./bikes/noster-aro29.webp";

type StockBike = Omit<CatalogBike, "id" | "image" | "color" | "colors"> & {
  color: string;
  image: string;
  frame: CatalogBikeColor["photoFrame"];
};

const bikes = {
  "gti-preta": {
    brand: "GTI",
    name: "Aro 29",
    category: "Mountain bike · Aro 29",
    color: "Preta e dourada",
    image: gtiPreta,
    frame: {
      wheelSpan: 0.9493,
      wheelCenter: 0.5003,
      wheelBottom: 0.994,
      wheels: [
        [0.2132, 0.7131, 0.187, 0.278],
        [0.7849, 0.7162, 0.1894, 0.2778],
      ],
      rearRack: [331, 356],
    },
    palette: {
      surface: "#e6cd92",
      surfaceHi: "#dcbe77",
      button: "#5f4708",
      tint: "#f7efdc",
      onSurface: "#32260a",
      accent: "#6b500b",
    },
    description:
      "Aro 29 com bagageiro traseiro, suspensão dianteira e freios a disco: serve ao trabalho durante a semana e ao passeio no domingo.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
      { label: "Bagagem", value: "Bagageiro traseiro" },
    ],
  },
  "gti-azul": {
    brand: "GTI",
    name: "RSX",
    category: "Mountain bike · Aro 29",
    color: "Azul-marinho",
    image: gtiAzul,
    frame: {
      wheelSpan: 0.9736,
      wheelCenter: 0.5,
      wheelBottom: 0.994,
      wheels: [
        [0.2221, 0.6963, 0.208, 0.2978],
        [0.7841, 0.6926, 0.2018, 0.2942],
      ],
      fork: [334, 358],
    },
    palette: {
      surface: "#b2c5d9",
      surfaceHi: "#9eb5ce",
      button: "#233c57",
      tint: "#e0e8f0",
      onSurface: "#192b41",
      accent: "#2e4967",
    },
    description:
      "Mountain bike azul-marinho com suspensão dianteira e pneus cravados, para a cidade e a estrada de terra.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Transmissão", value: "Três coroas dianteiras" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "gta-camaleao": {
    brand: "GTA",
    name: "Camaleão",
    category: "Freeride · Aro 26",
    color: "Camaleão, roxo e vermelho",
    image: gtaCamaleao,
    frame: {
      wheelSpan: 0.9804,
      wheelCenter: 0.5003,
      wheelBottom: 0.995,
      wheels: [
        [0.2032, 0.6983, 0.1926, 0.2965],
        [0.8032, 0.699, 0.187, 0.2954],
      ],
    },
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
      { label: "Quadro", value: "Baixo" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "gta-rebel-verde": {
    brand: "GTA",
    name: "Rebel",
    category: "Freeride · Aro 26",
    color: "Verde-neon",
    image: gtaRebelVerde,
    frame: {
      wheelSpan: 0.9797,
      wheelCenter: 0.5,
      wheelBottom: 0.996,
      wheels: [
        [0.2021, 0.7156, 0.1913, 0.2781],
        [0.7998, 0.7167, 0.1902, 0.2787],
      ],
    },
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
  "tsw-vermelha-azul": {
    brand: "TSW",
    name: "Shimano",
    category: "Mountain bike · Aro 29",
    color: "Vermelha e azul",
    image: tswVermelhaAzul,
    frame: {
      wheelSpan: 0.9804,
      wheelCenter: 0.5003,
      wheelBottom: 0.994,
      wheels: [
        [0.2085, 0.704, 0.1978, 0.2897],
        [0.7944, 0.7052, 0.1955, 0.2889],
      ],
    },
    palette: {
      surface: "#f0aaa7",
      surfaceHi: "#e89490",
      button: "#25345f",
      tint: "#fae4e3",
      onSurface: "#3a1110",
      accent: "#2b3c6d",
    },
    description:
      "Mountain bike aro 29 com transmissão Shimano, para o asfalto e a estrada de terra.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Transmissão", value: "Shimano" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "passion-creme": {
    brand: "Passion",
    name: "Aro 26",
    category: "Urbana · Aro 26",
    color: "Creme",
    image: passionCreme,
    frame: { wheelSpan: 0.9486, wheelCenter: 0.5, wheelBottom: 0.994 },
    palette: {
      surface: "#ebd8bb",
      surfaceHi: "#e0c8a3",
      button: "#7a3d1e",
      tint: "#f8f0e3",
      onSurface: "#3a2413",
      accent: "#874522",
    },
    description:
      "Urbana de quadro baixo com cesta e cadeirinha infantil na foto. Confirme na loja quais acessórios acompanham a bike.",
    specs: [
      { label: "Rodas", value: "Aro 26" },
      { label: "Quadro", value: "Baixo" },
      { label: "Paralamas", value: "Dianteiro e traseiro" },
      { label: "Na foto", value: "Cesta e cadeirinha infantil" },
    ],
  },
  "oggi-oliva": {
    brand: "Oggi",
    name: "Hacker Sport",
    category: "Mountain bike · Aro 29",
    color: "Verde-oliva e laranja",
    image: oggiOliva,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2079, 0.7026, 0.1952, 0.2889],
        [0.7912, 0.7061, 0.1965, 0.2888],
      ],
    },
    palette: {
      surface: "#c8d2a5",
      surfaceHi: "#b4c18e",
      button: "#3a482a",
      tint: "#e7ebda",
      onSurface: "#232e17",
      accent: "#465831",
    },
    description:
      "Mountain bike com suspensão dianteira e pneus cravados, para pedais na cidade e em estradas de terra.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Pneus", value: "Cravados" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "oggi-cinza": {
    brand: "Oggi",
    name: "Velloce Disc",
    category: "Estrada",
    color: "Grafite",
    image: oggiCinza,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2103, 0.6997, 0.1972, 0.2934],
        [0.7856, 0.6991, 0.2016, 0.296],
      ],
    },
    palette: {
      surface: "#bbc6d3",
      surfaceHi: "#aab8c7",
      button: "#36455d",
      tint: "#e3e8ee",
      onSurface: "#1c293b",
      accent: "#3f526a",
    },
    description:
      "Bike de estrada com guidão curvo, que permite variar a posição das mãos em treinos e passeios no asfalto.",
    specs: [
      { label: "Uso", value: "Asfalto" },
      { label: "Guidão", value: "Curvo de estrada" },
      { label: "Freios", value: "A disco" },
      { label: "Transmissão", value: "Duas coroas dianteiras" },
    ],
  },
  "absolute-azul": {
    brand: "Absolute",
    name: "MTB",
    category: "Mountain bike · Cross-country",
    color: "Azul e prata",
    image: absoluteAzul,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2052, 0.7017, 0.1923, 0.2923],
        [0.7878, 0.7054, 0.1998, 0.291],
      ],
    },
    palette: {
      surface: "#b5c7ed",
      surfaceHi: "#a1b7e4",
      button: "#30477e",
      tint: "#e0e8f7",
      onSurface: "#233454",
      accent: "#344c85",
    },
    description:
      "Mountain bike de uma coroa dianteira, com suspensão e pneus de cross-country. Leve nas subidas e firme na terra.",
    specs: [
      { label: "Uso", value: "Trilha e estradão" },
      { label: "Transmissão", value: "Uma coroa dianteira" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "rava-branca": {
    brand: "Rava",
    name: "Nazca",
    category: "Mountain bike · Cross-country",
    color: "Branca e vermelha",
    image: ravaBranca,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2014, 0.7051, 0.1879, 0.2826],
        [0.7917, 0.7073, 0.195, 0.2864],
      ],
    },
    palette: {
      surface: "#efc2b5",
      surfaceHi: "#e6ad9f",
      button: "#882f20",
      tint: "#f9e7e0",
      onSurface: "#46231c",
      accent: "#8d3223",
    },
    description:
      "Mountain bike branca e vermelha com pneus de faixa bege. Uma coroa só na frente simplifica as trocas de marcha na trilha.",
    specs: [
      { label: "Uso", value: "Trilha e estradão" },
      { label: "Transmissão", value: "Uma coroa dianteira" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Pneus", value: "Faixa bege" },
    ],
  },
  "rava-turquesa": {
    brand: "Rava",
    name: "MTB Turquesa",
    category: "Mountain bike",
    color: "Turquesa",
    image: ravaTurquesa,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2065, 0.6923, 0.1935, 0.2938],
        [0.787, 0.6951, 0.1999, 0.2999],
      ],
    },
    palette: {
      surface: "#aedfd9",
      surfaceHi: "#98d0c9",
      button: "#1e5354",
      tint: "#ddf0ec",
      onSurface: "#153b3b",
      accent: "#245858",
    },
    description:
      "Mountain bike turquesa com grafismos iridescentes, suspensão dianteira e pneus cravados.",
    specs: [
      { label: "Suspensão", value: "Dianteira" },
      { label: "Pneus", value: "Cravados" },
      { label: "Transmissão", value: "Câmbios dianteiro e traseiro" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "rava-lite": {
    brand: "Rava",
    name: "Lite",
    category: "Elétrica · Aro 24",
    color: "Preta",
    image: ravaLite,
    frame: { wheelSpan: 0.9077, wheelCenter: 0.5005, wheelBottom: 0.9955 },
    palette: {
      surface: "#dfcbb5",
      surfaceHi: "#d3bda4",
      button: "#523d2b",
      tint: "#f0e7dc",
      onSurface: "#35291e",
      accent: "#61482f",
    },
    description:
      "Elétrica de quadro baixo, fácil de subir e descer, com cesta na frente e bagageiro atrás para o dia a dia na cidade.",
    specs: [
      { label: "Tipo", value: "Bicicleta elétrica" },
      { label: "Rodas", value: "Aro 24" },
      { label: "Quadro", value: "Baixo" },
      { label: "Bagagem", value: "Cesta e bagageiro" },
    ],
  },
  "viking-flame": {
    brand: "Viking X",
    name: "Flame",
    category: "Freeride · Aro 26",
    color: "Grafite com pneus verdes",
    image: vikingFlame,
    frame: {
      wheelSpan: 0.9746,
      wheelCenter: 0.4995,
      wheelBottom: 0.9955,
      wheels: [
        [0.2002, 0.7009, 0.1871, 0.2851],
        [0.7922, 0.7032, 0.1944, 0.2911],
      ],
    },
    palette: {
      surface: "#d5f591",
      surfaceHi: "#c5ed73",
      button: "#b6ed25",
      tint: "#eff9da",
      onSurface: "#253309",
      accent: "#486700",
    },
    description:
      "Freeride grafite com pneus verdes, aros VMAXX, suspensão Absolute e freios a disco. Feita para ser notada na rua.",
    specs: [
      { label: "Pneus", value: "Flame · aro 26" },
      { label: "Aros", value: "VMAXX" },
      { label: "Suspensão", value: "Absolute · dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "viking-x-tuff": {
    brand: "Viking X",
    name: "Tuff 25",
    category: "Freeride",
    color: "Branca com pneus azuis",
    image: vikingXTuff,
    frame: {
      wheelSpan: 0.9736,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.1935, 0.718, 0.1805, 0.2763],
        [0.7984, 0.7147, 0.1885, 0.28],
      ],
    },
    palette: {
      surface: "#98c3e1",
      surfaceHi: "#84b7db",
      button: "#203f55",
      tint: "#d5e5f1",
      onSurface: "#122430",
      accent: "#274d68",
    },
    description:
      "Freeride branca e azul-marinho com pneus azuis e aros VMAXX. Robusta para manobras e passeios na cidade.",
    specs: [
      { label: "Pneus", value: "Azuis" },
      { label: "Aros", value: "VMAXX" },
      { label: "Suspensão", value: "Absolute · dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "freeride-laranja": {
    brand: "Viking X",
    name: "Freeride",
    category: "Freeride",
    color: "Laranja com aros roxos",
    image: freerideLaranja,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.994,
      wheels: [
        [0.1964, 0.7072, 0.1829, 0.2755],
        [0.7916, 0.7092, 0.1947, 0.2835],
      ],
    },
    palette: {
      surface: "#ffc188",
      surfaceHi: "#ffb270",
      button: "#ff861c",
      tint: "#fff0e2",
      onSurface: "#302013",
      accent: "#ab4800",
    },
    description:
      "Freeride laranja com aros roxos, quadro robusto, suspensão dianteira e freios a disco.",
    specs: [
      { label: "Estilo", value: "Freeride" },
      { label: "Aros", value: "VMAXX roxos" },
      { label: "Suspensão", value: "Absolute · dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "freeride-roxa": {
    brand: "Viking X",
    name: "Tuff Roxa",
    category: "Freeride",
    color: "Roxa",
    image: freerideRoxa,
    frame: {
      wheelSpan: 0.9746,
      wheelCenter: 0.5005,
      wheelBottom: 0.9955,
      wheels: [
        [0.1927, 0.7209, 0.1798, 0.2738],
        [0.8009, 0.7187, 0.1861, 0.2767],
      ],
    },
    palette: {
      surface: "#c29fdb",
      surfaceHi: "#b68cd4",
      button: "#3f2055",
      tint: "#e5d6f0",
      onSurface: "#241230",
      accent: "#4d2768",
    },
    description:
      "Freeride roxa do quadro aos aros, com geometria baixa, suspensão dianteira e freios a disco.",
    specs: [
      { label: "Estilo", value: "Freeride" },
      { label: "Aros", value: "Roxos" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "mtb-aro29": {
    brand: "MTB",
    name: "Aro 29",
    category: "Mountain bike · Aro 29",
    color: "Preta e vermelha",
    image: mtbAro29,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.2002, 0.703, 0.1866, 0.2872],
        [0.7911, 0.7024, 0.1957, 0.2912],
      ],
    },
    palette: {
      surface: "#db9fa4",
      surfaceHi: "#d48c92",
      button: "#552025",
      tint: "#f0d6d8",
      onSurface: "#301215",
      accent: "#68272d",
    },
    description:
      "Mountain bike preta e vermelha com pneus de faixa bege, suspensão dianteira e freios a disco. Boa na trilha e no dia a dia.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Pneus", value: "Faixa bege" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "oxs-emtb": {
    brand: "OXS",
    name: "e-MTB",
    category: "Mountain bike elétrica",
    color: "Preta",
    image: oxsEmtb,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.1969, 0.7103, 0.1835, 0.284],
        [0.7982, 0.706, 0.1883, 0.287],
      ],
    },
    palette: {
      surface: "#b3bbc7",
      surfaceHi: "#a4aebc",
      button: "#323943",
      tint: "#dfe2e7",
      onSurface: "#1c2026",
      accent: "#3d4652",
    },
    description:
      "Mountain bike elétrica com a bateria no tubo inferior: a assistência entra para ajudar nas subidas.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Bateria", value: "No tubo inferior" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "streetgo-s17": {
    brand: "StreetGo",
    name: "S17",
    category: "Elétrica · Pneus largos",
    color: "Preta e marrom",
    image: streetgoS17,
    frame: { wheelSpan: 0.9736, wheelCenter: 0.5, wheelBottom: 0.9955 },
    palette: {
      surface: "#d1b7a9",
      surfaceHi: "#c8aa98",
      button: "#4c3629",
      tint: "#ebe1db",
      onSurface: "#2b1e17",
      accent: "#5d4232",
    },
    description:
      "Elétrica com jeito de moto: banco longo marrom, bateria no tanque, farol redondo e pneus largos.",
    specs: [
      { label: "Estilo", value: "Moto retrô" },
      { label: "Pneus", value: "Largos" },
      { label: "Banco", value: "Longo, marrom" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "v8-pro": {
    brand: "V8",
    name: "Pro",
    category: "Elétrica · Pneus largos",
    color: "Preta e caramelo",
    image: v8Pro,
    frame: { wheelSpan: 0.9554, wheelCenter: 0.5, wheelBottom: 0.9955 },
    palette: {
      surface: "#cdbaac",
      surfaceHi: "#c4ad9c",
      button: "#49382c",
      tint: "#eae2dc",
      onSurface: "#292019",
      accent: "#594436",
    },
    description:
      "Elétrica estilo moto com banco caramelo, bateria no quadro e pneus largos, confortável em ruas irregulares.",
    specs: [
      { label: "Pneus", value: "Largos" },
      { label: "Suspensão", value: "Dianteira e traseira" },
      { label: "Bateria", value: "No quadro" },
      { label: "Banco", value: "Longo, caramelo" },
    ],
  },
  "v29-pro": {
    brand: "V29",
    name: "Pro",
    category: "Elétrica · Pneus largos",
    color: "Preta",
    image: v29Pro,
    frame: { wheelSpan: 0.9584, wheelCenter: 0.4995, wheelBottom: 0.994 },
    palette: {
      surface: "#d4a5a9",
      surfaceHi: "#cc9499",
      button: "#4f262a",
      tint: "#edd9db",
      onSurface: "#2d1617",
      accent: "#602e33",
    },
    description:
      "Elétrica estilo moto com farol, retrovisores e bateria no quadro. Pergunte potência e autonomia na loja.",
    specs: [
      { label: "Pneus", value: "Largos" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Bateria", value: "No quadro" },
      { label: "Acessórios", value: "Farol e retrovisores" },
    ],
  },
  "caloi-mobylette": {
    brand: "Caloi",
    name: "Mobylette",
    category: "Elétrica",
    color: "Azul",
    image: caloiMobylette,
    frame: { wheelSpan: 0.9746, wheelCenter: 0.5005, wheelBottom: 0.9955 },
    palette: {
      surface: "#98aee1",
      surfaceHi: "#849fdb",
      button: "#203055",
      tint: "#d5ddf1",
      onSurface: "#121b30",
      accent: "#273b68",
    },
    description:
      "A elétrica retrô da Caloi: quadro azul estilo moto, banco longo, farol redondo e pneus largos.",
    specs: [
      { label: "Estilo", value: "Retrô" },
      { label: "Pneus", value: "Largos" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "scooter-retro": {
    brand: "Scooter",
    name: "Retrô",
    category: "Mobilidade elétrica",
    color: "Creme",
    image: scooterRetro,
    frame: { wheelSpan: 0.8895, wheelCenter: 0.4995, wheelBottom: 0.994 },
    palette: {
      surface: "#dbc79f",
      surfaceHi: "#d4bc8c",
      button: "#554320",
      tint: "#f0e7d6",
      onSurface: "#302612",
      accent: "#685227",
    },
    description:
      "Scooter elétrica de linhas retrô, com banco caramelo, piso xadrez e farol redondo. Consulte autonomia e documentação na loja.",
    specs: [
      { label: "Estilo", value: "Retrô" },
      { label: "Banco", value: "Caramelo, com encosto" },
      { label: "Acessórios", value: "Retrovisores" },
      { label: "Uso", value: "Cidade" },
    ],
  },
  "trinity-m1": {
    brand: "Trinity",
    name: "M1 Tank",
    category: "Mobilidade elétrica",
    color: "Preta",
    image: trinityM1,
    frame: { wheelSpan: 0.935, wheelCenter: 0.4827, wheelBottom: 0.9962 },
    palette: {
      surface: "#c9ed76",
      surfaceHi: "#b6d960",
      button: "#345320",
      tint: "#e4f1ca",
      onSurface: "#192713",
      accent: "#365620",
    },
    description:
      "Elétrica de plataforma baixa, com cesta dianteira de metal, farol integrado e assento traseiro com encosto.",
    specs: [
      { label: "Plataforma", value: "Baixa" },
      { label: "Suspensão", value: "Dianteira e traseira" },
      { label: "Bagagem", value: "Cesta metálica" },
      { label: "Assento traseiro", value: "Com encosto" },
    ],
  },
  "triciclo-fenix": {
    brand: "Fenix",
    name: "Triciclo elétrico",
    category: "Mobilidade elétrica",
    color: "Cinza",
    image: tricicloFenix,
    frame: { wheelSpan: 0.8773, wheelCenter: 0.4752, wheelBottom: 0.9955 },
    palette: {
      surface: "#b7bec2",
      surfaceHi: "#aab2b6",
      button: "#363c3f",
      tint: "#e1e4e5",
      onSurface: "#1e2224",
      accent: "#42494d",
    },
    description:
      "Triciclo elétrico com banco com encosto e braços, cesta dianteira e baú traseiro. Estável nas três rodas.",
    specs: [
      { label: "Rodas", value: "Três" },
      { label: "Banco", value: "Com encosto e braços" },
      { label: "Bagagem", value: "Cesta e baú" },
      { label: "Acessórios", value: "Retrovisores" },
    ],
  },
  "wehawk-01": {
    brand: "Wehawk",
    name: "01",
    category: "Bicicleta elétrica",
    color: "Branca e cinza",
    image: wehawk01,
    frame: { wheelSpan: 0.9422, wheelCenter: 0.5005, wheelBottom: 0.994 },
    palette: {
      surface: "#b5bdc5",
      surfaceHi: "#a6b0b9",
      button: "#343b42",
      tint: "#e0e3e6",
      onSurface: "#1d2125",
      accent: "#3f4750",
    },
    description:
      "Elétrica de quadro baixo com cesta dianteira, farol, retrovisores e bagageiro para o dia a dia na cidade.",
    specs: [
      { label: "Quadro", value: "Baixo" },
      { label: "Bagagem", value: "Cesta e bagageiro" },
      { label: "Acessórios", value: "Farol e retrovisores" },
      { label: "Uso", value: "Cidade" },
    ],
  },
  "evolo-branca": {
    brand: "Evolo",
    name: "Branca",
    category: "Mountain bike",
    color: "Branca e vermelha",
    image: evoloBranca,
    frame: {
      wheelSpan: 0.9696,
      wheelCenter: 0.5,
      wheelBottom: 0.9962,
      wheels: [
        [0.2084, 0.7269, 0.1927, 0.2696],
        [0.7939, 0.7212, 0.1904, 0.2701],
      ],
      fork: [334, 360],
    },
    palette: {
      surface: "#66766b",
      surfaceHi: "#778980",
      button: "#304137",
      tint: "#dfe9e0",
      onSurface: "#ffffff",
      accent: "#3e5847",
    },
    description:
      "Quadro branco com grafismos vermelhos, suspensão dianteira preta e pneus cravados. Tem freio a disco e marchas.",
    specs: [
      { label: "Suspensão", value: "Dianteira" },
      { label: "Pneus", value: "Cravados" },
      { label: "Freio dianteiro", value: "A disco" },
      { label: "Transmissão", value: "Com marchas" },
    ],
  },
  "evolo-preta": {
    brand: "Evolo",
    name: "Preta",
    category: "Mountain bike",
    color: "Preta e vermelha",
    image: evoloPreta,
    frame: {
      wheelSpan: 0.9688,
      wheelCenter: 0.5004,
      wheelBottom: 0.9962,
      wheels: [
        [0.205, 0.7037, 0.1887, 0.2845],
        [0.7956, 0.7155, 0.1883, 0.2796],
      ],
    },
    palette: {
      surface: "#f2c8ac",
      surfaceHi: "#e8b798",
      button: "#8c3924",
      tint: "#f4e2d7",
      onSurface: "#4a291d",
      accent: "#843724",
    },
    description:
      "Quadro preto com grafismos em vermelho-alaranjado, garfo de suspensão Evolo e pneus cravados.",
    specs: [
      { label: "Suspensão", value: "Garfo Evolo" },
      { label: "Pneus", value: "Cravados" },
      { label: "Freio dianteiro", value: "A disco" },
      { label: "Transmissão", value: "Com marchas" },
    ],
  },
  "evolo-rosa": {
    brand: "Evolo",
    name: "Rosa",
    category: "Mountain bike",
    color: "Rosa",
    image: evoloRosa,
    frame: {
      wheelSpan: 0.9696,
      wheelCenter: 0.5,
      wheelBottom: 0.9962,
      wheels: [
        [0.198, 0.7159, 0.1815, 0.2685],
        [0.7958, 0.7233, 0.1889, 0.2718],
      ],
    },
    palette: {
      surface: "#f1bfd0",
      surfaceHi: "#e3a5bd",
      button: "#7e264c",
      tint: "#f5e0ea",
      onSurface: "#40192d",
      accent: "#7e264c",
    },
    description: "Quadro rosa com tubo superior rebaixado, grafismos brancos e componentes pretos.",
    specs: [
      { label: "Quadro", value: "Tubo superior rebaixado" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Pneus", value: "Cravados" },
      { label: "Transmissão", value: "Com marchas" },
    ],
  },
  "thor-mtb": {
    brand: "Thor",
    name: "MTB",
    category: "Mountain bike · Aro 29",
    color: "Preta e verde",
    image: thorMtb,
    frame: {
      wheelSpan: 0.9696,
      wheelCenter: 0.5,
      wheelBottom: 0.9962,
      wheels: [
        [0.1953, 0.7222, 0.179, 0.2688],
        [0.7974, 0.7243, 0.1863, 0.2711],
      ],
    },
    palette: {
      surface: "#b5e8ab",
      surfaceHi: "#a0d796",
      button: "#265830",
      tint: "#ddf0d7",
      onSurface: "#1d3323",
      accent: "#265830",
    },
    description:
      "Mountain bike preta com grafismos verdes e azuis, suspensão dianteira e pneus cravados de faixa marrom.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Suspensão", value: "Garfo Evolo" },
      { label: "Freio dianteiro", value: "A disco" },
      { label: "Pneus", value: "Faixa marrom" },
    ],
  },
  "south-hunter": {
    brand: "South",
    name: "Hunter",
    category: "Urbana",
    color: "Azul e verde",
    image: southHunter,
    frame: {
      wheelSpan: 0.9696,
      wheelCenter: 0.5,
      wheelBottom: 0.9962,
      wheels: [
        [0.2114, 0.7099, 0.1954, 0.2848],
        [0.8015, 0.7216, 0.1822, 0.2742],
      ],
      fork: [339, 370],
    },
    palette: {
      surface: "#c0caff",
      surfaceHi: "#aebbf3",
      button: "#263b93",
      tint: "#dce3fa",
      onSurface: "#182449",
      accent: "#263b93",
    },
    description:
      "Quadro azul com detalhes verdes, garfo rígido e guidão reto. As marchas ajudam a variar o ritmo entre o plano e a subida.",
    specs: [
      { label: "Garfo", value: "Rígido" },
      { label: "Freios", value: "V-brake" },
      { label: "Guidão", value: "Reto" },
      { label: "Transmissão", value: "Câmbios dianteiro e traseiro" },
    ],
  },
  "south-rosa": {
    brand: "South",
    name: "Love Girl",
    category: "Passeio",
    color: "Rosa",
    image: southRosa,
    frame: { wheelSpan: 0.9696, wheelCenter: 0.5, wheelBottom: 0.9962 },
    palette: {
      surface: "#f5c4d9",
      surfaceHi: "#e7a7c4",
      button: "#8e2355",
      tint: "#f7e0eb",
      onSurface: "#42152e",
      accent: "#8e2355",
    },
    description:
      "Bike de passeio rosa com cesta dianteira, bagageiro e paralamas na cor do quadro.",
    specs: [
      { label: "Bagagem", value: "Cesta e bagageiro" },
      { label: "Transmissão", value: "Sem câmbio externo" },
      { label: "Proteção", value: "Paralamas e cobre-corrente" },
      { label: "Uso", value: "Passeio" },
    ],
  },
  "cairu-star": {
    brand: "Cairu",
    name: "Star Girl",
    category: "Infantil · Aro 20",
    color: "Rosa e azul",
    image: cairuStar,
    frame: {
      wheelSpan: 0.9696,
      wheelCenter: 0.5,
      wheelBottom: 0.9962,
      wheels: [
        [0.1805, 0.7539, 0.1642, 0.2393],
        [0.8122, 0.7593, 0.1725, 0.2385],
      ],
      fork: [326, 358],
    },
    palette: {
      surface: "#e9bce4",
      surfaceHi: "#dba4d9",
      button: "#742b6b",
      tint: "#f1def0",
      onSurface: "#401d3c",
      accent: "#742b6b",
    },
    description: "Infantil aro 20 com quadro rosa, detalhes azuis e cesta dianteira.",
    specs: [
      { label: "Rodas", value: "Aro 20" },
      { label: "Freios", value: "V-brake" },
      { label: "Bagagem", value: "Cesta dianteira" },
      { label: "Uso", value: "Criança" },
    ],
  },
  "infantil-rosa": {
    brand: "Infantil",
    name: "Aro 20",
    category: "Infantil · Aro 20",
    color: "Rosa com flores",
    image: infantilRosa,
    frame: {
      wheelSpan: 0.9757,
      wheelCenter: 0.5,
      wheelBottom: 0.9955,
      wheels: [
        [0.1862, 0.7231, 0.173, 0.2645],
        [0.813, 0.7371, 0.1739, 0.2566],
      ],
      fork: [322, 371],
    },
    palette: {
      surface: "#e198bd",
      surfaceHi: "#db84b0",
      button: "#55203b",
      tint: "#f1d5e3",
      onSurface: "#301221",
      accent: "#682747",
    },
    description:
      "Infantil rosa com cestinha, guidão alto e adesivos de flores. Consulte o tamanho ideal na loja.",
    specs: [
      { label: "Rodas", value: "Aro 20" },
      { label: "Guidão", value: "Alto" },
      { label: "Bagagem", value: "Cesta dianteira" },
      { label: "Uso", value: "Criança" },
    ],
  },
  "queen-titan-branca": {
    brand: "Queen",
    name: "Titan Sport",
    category: "Mountain bike · Aro 29",
    color: "Branca",
    image: queenTitanBranca,
    frame: {
      wheelSpan: 0.9768,
      wheelCenter: 0.4998,
      wheelBottom: 0.994,
      wheels: [
        [0.2044, 0.6982, 0.193, 0.2856],
        [0.7952, 0.7084, 0.193, 0.2856],
      ],
    },
    palette: {
      surface: "#a9b2ad",
      surfaceHi: "#98a39d",
      button: "#2f3a35",
      tint: "#e6eae8",
      onSurface: "#18201c",
      accent: "#3a4942",
    },
    description:
      "Mountain bike branca com quadro de alumínio e cabos por dentro do tubo. A suspensão tem trava no ombro, para render mais no asfalto.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Transmissão", value: "Shimano Tourney · 21 marchas" },
      { label: "Suspensão", value: "Dianteira, com trava" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "queen-titan-laranja": {
    brand: "Queen",
    name: "Titan Sport",
    category: "Mountain bike · Aro 29",
    color: "Laranja",
    image: queenTitanLaranja,
    frame: {
      wheelSpan: 0.9773,
      wheelCenter: 0.4999,
      wheelBottom: 0.994,
      wheels: [
        [0.2065, 0.6948, 0.1953, 0.2839],
        [0.79, 0.712, 0.1985, 0.282],
      ],
    },
    palette: {
      surface: "#efa58f",
      surfaceHi: "#e98f75",
      button: "#7a1f0c",
      tint: "#fae2da",
      onSurface: "#3a1208",
      accent: "#8f2610",
    },
    description:
      "Mountain bike laranja com quadro de alumínio e cabos por dentro do tubo. A suspensão tem trava no ombro, para render mais no asfalto.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Transmissão", value: "Shimano Tourney · 21 marchas" },
      { label: "Suspensão", value: "Dianteira, com trava" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "ksw-xlt": {
    brand: "KSW",
    name: "XLT 300",
    category: "Mountain bike · Aro 29",
    color: "Preta, branca e vermelha",
    image: kswXlt,
    frame: {
      wheelSpan: 0.9736,
      wheelCenter: 0.5006,
      wheelBottom: 0.994,
      wheels: [
        [0.2119, 0.7029, 0.1981, 0.2911],
        [0.7908, 0.6978, 0.1966, 0.2866],
      ],
    },
    palette: {
      surface: "#d9a7a5",
      surfaceHi: "#cf9290",
      button: "#6b1a1c",
      tint: "#f3e0df",
      onSurface: "#301011",
      accent: "#7c1f22",
    },
    description:
      "Mountain bike com quadro de alumínio, 27 marchas e freio a disco hidráulico. Vai bem na trilha leve, no estradão e na cidade.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Transmissão", value: "27 marchas" },
      { label: "Suspensão", value: "Dianteira · 80 mm" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "cannondale-trail": {
    brand: "Cannondale",
    name: "Trail 6",
    category: "Mountain bike · Aro 29",
    color: "Cinza-ardósia",
    image: cannondaleTrail,
    frame: {
      wheelSpan: 0.9742,
      wheelCenter: 0.5005,
      wheelBottom: 0.994,
      wheels: [
        [0.2051, 0.709, 0.1917, 0.2841],
        [0.7948, 0.7101, 0.1928, 0.2839],
      ],
      fork: [322, 351],
    },
    palette: {
      surface: "#a9b6c4",
      surfaceHi: "#98a7b8",
      button: "#2b3a4b",
      tint: "#e2e8ee",
      onSurface: "#17212c",
      accent: "#34475c",
    },
    description:
      "Mountain bike com quadro de alumínio SmartForm C3 e 100 mm de suspensão, para começar na trilha e pedalar na cidade.",
    specs: [
      { label: "Quadro", value: "Alumínio SmartForm C3" },
      { label: "Suspensão", value: "SR Suntour XCT · 100 mm" },
      { label: "Transmissão", value: "Shimano · 2 × 8" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "sunpeed-triton": {
    brand: "Sunpeed",
    name: "Triton",
    category: "Estrada",
    color: "Azul-petróleo",
    image: sunpeedTriton,
    frame: {
      wheelSpan: 0.9753,
      wheelCenter: 0.5007,
      wheelBottom: 0.994,
      wheels: [
        [0.212, 0.7034, 0.199, 0.2906],
        [0.789, 0.6937, 0.1993, 0.291],
      ],
    },
    palette: {
      surface: "#8cc3c8",
      surfaceHi: "#76b5bb",
      button: "#0b4a52",
      tint: "#d9edef",
      onSurface: "#07292d",
      accent: "#0d5a63",
    },
    description:
      "Bike de estrada azul-petróleo com garfo branco. Quadro e garfo de alumínio e freio a disco hidráulico, para treinos e passeios no asfalto.",
    specs: [
      { label: "Uso", value: "Asfalto" },
      { label: "Quadro", value: "Alumínio" },
      { label: "Transmissão", value: "Sensah · 2 × 9" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "sunpeed-astro": {
    brand: "Sunpeed",
    name: "Astro",
    category: "Estrada",
    color: "Rosa e azul",
    image: sunpeedAstro,
    frame: {
      wheelSpan: 0.9755,
      wheelCenter: 0.5006,
      wheelBottom: 0.994,
      wheels: [
        [0.2087, 0.7048, 0.1959, 0.2868],
        [0.7889, 0.7048, 0.1994, 0.2892],
      ],
    },
    palette: {
      surface: "#e3b3c3",
      surfaceHi: "#dba1b5",
      button: "#5d2a44",
      tint: "#f5e3ea",
      onSurface: "#33131f",
      accent: "#6f3150",
    },
    description:
      "Bike de estrada que vai do rosa ao azul-claro, com quadro de alumínio, garfo de carbono e grupo Shimano Tiagra.",
    specs: [
      { label: "Quadro", value: "Alumínio" },
      { label: "Garfo", value: "Carbono" },
      { label: "Transmissão", value: "Shimano Tiagra · 2 × 10" },
      { label: "Freios", value: "A disco hidráulico" },
    ],
  },
  "gios-frx": {
    brand: "Gios",
    name: "FRX Evo",
    category: "Freeride · Aro 26",
    color: "Vermelha",
    image: giosFrx,
    frame: {
      wheelSpan: 0.9751,
      wheelCenter: 0.4999,
      wheelBottom: 0.994,
      wheels: [
        [0.2097, 0.7044, 0.1974, 0.2896],
        [0.805, 0.7074, 0.1824, 0.2712],
      ],
    },
    palette: {
      surface: "#eba09b",
      surfaceHi: "#e48a84",
      button: "#7c1310",
      tint: "#f9e0de",
      onSurface: "#390d0b",
      accent: "#8f1814",
    },
    description:
      "Freeride vermelha de quadro baixo, com aros VMAXX, suspensão dianteira e 21 marchas.",
    specs: [
      { label: "Rodas", value: "Aro 26" },
      { label: "Transmissão", value: "21 marchas" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "alfameq-furia": {
    brand: "Alfameq",
    name: "Fúria 244",
    category: "Freeride · Aro 26",
    color: "Azul",
    image: alfameqFuria,
    frame: {
      wheelSpan: 0.9739,
      wheelCenter: 0.5007,
      wheelBottom: 0.994,
      wheels: [
        [0.2178, 0.7153, 0.2041, 0.2787],
        [0.8106, 0.713, 0.177, 0.2701],
      ],
    },
    palette: {
      surface: "#9db6ea",
      surfaceHi: "#88a5e3",
      button: "#123a94",
      tint: "#dfe7f9",
      onSurface: "#0b1d47",
      accent: "#16429f",
    },
    description:
      "Freeride azul com quadro baixo de alumínio e pneus largos, feita para grau e manobras.",
    specs: [
      { label: "Rodas", value: "Aro 26" },
      { label: "Quadro", value: "Alumínio, baixo" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
  "noster-aro29": {
    brand: "Noster",
    name: "Aro 29",
    category: "Mountain bike · Aro 29",
    color: "Preta",
    image: nosterAro29,
    frame: {
      wheelSpan: 0.9727,
      wheelCenter: 0.5001,
      wheelBottom: 0.994,
      wheels: [
        [0.2055, 0.7182, 0.1917, 0.2758],
        [0.7909, 0.69, 0.1956, 0.2819],
      ],
      fork: [321, 350],
    },
    palette: {
      surface: "#b9b7b2",
      surfaceHi: "#a9a7a1",
      button: "#33322f",
      tint: "#e9e8e5",
      onSurface: "#1b1a18",
      accent: "#45433f",
    },
    description:
      "Mountain bike preta com 21 marchas, suspensão dianteira e pneus cravados, para o dia a dia e a estrada de terra.",
    specs: [
      { label: "Rodas", value: "Aro 29" },
      { label: "Transmissão", value: "21 marchas" },
      { label: "Suspensão", value: "Dianteira" },
      { label: "Freios", value: "A disco" },
    ],
  },
} satisfies Record<string, StockBike>;

type StockBikeId = keyof typeof bikes;

/**
 * Monta os `models` de uma loja, na ordem da lista. As fotos são de referência, então
 * a ficha pede para confirmar na loja. Use `confirmed` quando a foto for da própria loja.
 */
export function stockBikes(
  ids: readonly StockBikeId[],
  { confirmed = false }: { confirmed?: boolean } = {},
): CatalogBike[] {
  return ids.map((id) => {
    const { color, image, frame, ...bike }: StockBike = bikes[id];
    return {
      id,
      ...bike,
      ...colorOptions([
        { name: color, image, photoFrame: frame, illustrative: !confirmed || undefined },
      ]),
    };
  });
}
