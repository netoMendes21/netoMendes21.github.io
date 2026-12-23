import type { CatalogBikeColor } from "../../loja/types.ts";
import freerideLaranja from "./bikes/freeride-laranja.webp";
import vikingFlame from "./bikes/viking-flame.webp";
import absoluteAzul from "./bikes/absolute-azul.webp";
import gtiAzul from "./bikes/gti-azul.webp";
import oggiHacker from "./bikes/oggi-oliva.webp";
import oggiVelloce from "./bikes/oggi-cinza.webp";
import hackerAmarelo from "./bikes/cores/hacker-1.webp";
import hackerRosa from "./bikes/cores/hacker-2.webp";
import hackerVerde from "./bikes/cores/hacker-3.webp";
import hackerAzul from "./bikes/cores/hacker-4.webp";
import hackerVermelho from "./bikes/cores/hacker-5.webp";
import hackerLaranja from "./bikes/cores/hacker-6.webp";
import hackerBranco from "./bikes/cores/hacker-branco.webp";
import hackerPreto from "./bikes/cores/hacker-preto.webp";
import vellocePrata from "./bikes/cores/velloce-2024-1.webp";
import velloceAmarelo from "./bikes/cores/velloce-2024-2.webp";
import velloceVermelho from "./bikes/cores/velloce-2025-1.webp";
import velloceGrafite from "./bikes/cores/velloce-2025-2.webp";
import freerideVermelho from "./bikes/cores/viking-vermelho-azul-alinhada.webp";
import freerideRosa from "./bikes/cores/viking-rosa-verde-alinhada.webp";
import freeridePrata from "./bikes/cores/viking-prata-azul.webp";
import freerideRoxo from "./bikes/cores/viking-roxo-amarelo-alinhada.webp";
import freerideAmarelo from "./bikes/cores/viking-preto-amarelo.webp";
import freeridePretoVermelho from "./bikes/cores/viking-preto-vermelho.webp";
import freerideAzul from "./bikes/cores/viking-azul-amarelo.webp";
import flameAzul from "./bikes/cores/flame-azul.webp";
import flameRoxo from "./bikes/cores/flame-roxo.webp";
import flameLaranja from "./bikes/cores/flame-laranja.webp";
import flameRosa from "./bikes/cores/flame-rosa.webp";
import flameVermelho from "./bikes/cores/flame-vermelho.webp";
import flameAmarelo from "./bikes/cores/flame-amarelo.webp";
import flameBranco from "./bikes/cores/flame-branco.webp";
import flamePreto from "./bikes/cores/flame-preto.webp";
import absoluteAmarelo from "./bikes/cores/absolute-amarelo.webp";
import absoluteBranco from "./bikes/cores/absolute-branco.webp";
import absoluteGrafite from "./bikes/cores/absolute-grafite.webp";
import absolutePrata from "./bikes/cores/absolute-prata-verde.webp";
import absolutePreto from "./bikes/cores/absolute-preto.webp";
import absoluteRoxo from "./bikes/cores/absolute-roxo.webp";
import absoluteVermelho from "./bikes/cores/absolute-vermelho.webp";
import gtiAmarelo from "./bikes/cores/gti-amarelo-neon.webp";
import gtiAzulSignus from "./bikes/cores/gti-azul-signus.webp";
import gtiBranco from "./bikes/cores/gti-branco.webp";
import gtiCinza from "./bikes/cores/gti-cinza.webp";
import gtiLaranjaPreto from "./bikes/cores/gti-laranja-preto.webp";
import gtiLaranjaRoxo from "./bikes/cores/gti-laranja-roxo.webp";
import gtiPreto from "./bikes/cores/gti-preto.webp";
import gtiRosa from "./bikes/cores/gti-rosa.webp";

/** Referências de catálogo. A primeira cor de cada lista é a foto já apresentada pela loja. */
export const bikeColors = {
  // Combinações de montagem Freeride: https://overbicycles.com.br/bikes/vikingx-tuff-25
  // e https://www.biketechmoinhos.com.br/bicicletas/freeride/bicicleta-26-vikingx-tuff-x-25
  freeride: [
    {
      name: "Laranja / roxo",
      image: freerideLaranja,
      photoFrame: {
        wheelSpan: 0.9746,
        wheelCenter: 0.5005,
        wheelBottom: 0.994,
        wheels: [
          [0.1964, 0.7052, 0.183, 0.2764],
          [0.7941, 0.7087, 0.1908, 0.2835],
        ],
      },
    },
    {
      name: "Vermelho / azul",
      image: freerideVermelho,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9864,
        wheels: [
          [0.1961, 0.702, 0.1836, 0.2756],
          [0.7948, 0.7045, 0.1909, 0.2815],
        ],
      },
      illustrative: true,
    },
    {
      name: "Rosa / verde-menta",
      image: freerideRosa,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9879,
        wheels: [
          [0.1969, 0.7019, 0.1837, 0.2758],
          [0.7956, 0.7044, 0.1908, 0.2826],
        ],
      },
      illustrative: true,
    },
    {
      name: "Prata / azul",
      image: freeridePrata,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9894,
        wheels: [
          [0.197, 0.702, 0.1845, 0.2758],
          [0.7953, 0.7048, 0.1914, 0.2835],
        ],
      },
      illustrative: true,
    },
    {
      name: "Roxo / amarelo / verde",
      image: freerideRoxo,
      photoFrame: {
        wheelSpan: 0.9724,
        wheelCenter: 0.4995,
        wheelBottom: 0.9864,
        wheels: [
          [0.1983, 0.7001, 0.1846, 0.2766],
          [0.7948, 0.7038, 0.1893, 0.2815],
        ],
      },
      illustrative: true,
    },
    {
      name: "Preto / amarelo neon",
      image: freerideAmarelo,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9955,
        wheels: [
          [0.1969, 0.7047, 0.1841, 0.2804],
          [0.7957, 0.709, 0.1903, 0.2849],
        ],
      },
      illustrative: true,
    },
    {
      name: "Preto / vermelho",
      image: freeridePretoVermelho,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9894,
        wheels: [
          [0.1976, 0.7008, 0.1858, 0.2783],
          [0.7955, 0.7058, 0.191, 0.2824],
        ],
      },
      illustrative: true,
    },
    {
      name: "Azul / amarelo",
      image: freerideAzul,
      photoFrame: {
        wheelSpan: 0.9765,
        wheelCenter: 0.4995,
        wheelBottom: 0.9894,
        wheels: [
          [0.1966, 0.7011, 0.1853, 0.2791],
          [0.7954, 0.705, 0.191, 0.2842],
        ],
      },
      illustrative: true,
    },
  ],
  // Pneus Flame aro 26 do catálogo do distribuidor: https://thorbikes.com.br/produto/?id=1486
  flame: [
    {
      name: "Grafite / verde-limão",
      image: vikingFlame,
      photoFrame: {
        wheelSpan: 0.9736,
        wheelCenter: 0.5,
        wheelBottom: 0.994,
        wheels: [
          [0.2004, 0.6994, 0.1877, 0.2854],
          [0.7945, 0.7031, 0.1908, 0.2905],
        ],
      },
    },
    {
      name: "Grafite / azul",
      image: flameAzul,
      photoFrame: {
        wheelSpan: 0.9785,
        wheelCenter: 0.5005,
        wheelBottom: 0.9924,
        wheels: [
          [0.1987, 0.6985, 0.1871, 0.2867],
          [0.7959, 0.7004, 0.1925, 0.2912],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / roxo",
      image: flameRoxo,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.5,
        wheelBottom: 0.9924,
        wheels: [
          [0.1993, 0.6991, 0.1882, 0.285],
          [0.7957, 0.7008, 0.1911, 0.2904],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / laranja",
      image: flameLaranja,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.499,
        wheelBottom: 0.9894,
        wheels: [
          [0.1989, 0.6971, 0.188, 0.286],
          [0.7941, 0.7001, 0.1916, 0.2899],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / rosa",
      image: flameRosa,
      photoFrame: {
        wheelSpan: 0.9785,
        wheelCenter: 0.4995,
        wheelBottom: 0.9955,
        wheels: [
          [0.199, 0.7001, 0.1883, 0.2877],
          [0.7943, 0.7024, 0.1925, 0.2923],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / vermelho",
      image: flameVermelho,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9924,
        wheels: [
          [0.1988, 0.6978, 0.1873, 0.2863],
          [0.7953, 0.702, 0.1915, 0.2901],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / amarelo",
      image: flameAmarelo,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.499,
        wheelBottom: 0.9909,
        wheels: [
          [0.1976, 0.7014, 0.1872, 0.2812],
          [0.7945, 0.7004, 0.1923, 0.2902],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / branco",
      image: flameBranco,
      photoFrame: {
        wheelSpan: 0.9847,
        wheelCenter: 0.5026,
        wheelBottom: 0.9985,
        wheels: [
          [0.2012, 0.701, 0.1915, 0.29],
          [0.8006, 0.7038, 0.1935, 0.294],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / preto",
      image: flamePreto,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.5,
        wheelBottom: 0.9909,
        wheels: [
          [0.1997, 0.6998, 0.1883, 0.2864],
          [0.7957, 0.7015, 0.1924, 0.29],
        ],
      },
      illustrative: true,
    },
  ],
  // Fotos oficiais: https://oggibikes.com.br/bike/velloce-disc-2025/ e /bike/velloce-disc-2024/
  velloce: [
    {
      name: "Cinza / prata",
      image: oggiVelloce,
      photoFrame: {
        wheelSpan: 0.9746,
        wheelCenter: 0.5005,
        wheelBottom: 0.9955,
        wheels: [
          [0.2092, 0.7006, 0.1963, 0.2913],
          [0.7869, 0.6994, 0.1995, 0.2946],
        ],
      },
    },
    {
      name: "Vermelho / preto (2025)",
      image: velloceVermelho,
      photoFrame: {
        wheelSpan: 0.8284,
        wheelCenter: 0.4963,
        wheelBottom: 0.8294,
        rotation: -2.11,
        wheels: [
          [0.2534, 0.5591, 0.1728, 0.2557],
          [0.7427, 0.5886, 0.1649, 0.2514],
        ],
      },
    },
    {
      name: "Grafite / preto (2025)",
      image: velloceGrafite,
      photoFrame: {
        wheelSpan: 0.9253,
        wheelCenter: 0.5037,
        wheelBottom: 0.8966,
        wheels: [
          [0.2287, 0.6043, 0.1874, 0.2863],
          [0.7803, 0.6057, 0.1846, 0.2856],
        ],
      },
    },
    {
      name: "Prata / preto (2024)",
      image: vellocePrata,
      photoFrame: {
        wheelSpan: 0.8358,
        wheelCenter: 0.5,
        wheelBottom: 0.9052,
        wheels: [
          [0.2501, 0.653, 0.1679, 0.2511],
          [0.7494, 0.653, 0.1674, 0.25],
        ],
      },
    },
    {
      name: "Amarelo / preto (2024)",
      image: velloceAmarelo,
      photoFrame: {
        wheelSpan: 0.8379,
        wheelCenter: 0.5011,
        wheelBottom: 0.9036,
        rotation: -0.97,
        wheels: [
          [0.2484, 0.6457, 0.168, 0.2513],
          [0.7492, 0.6584, 0.1676, 0.251],
        ],
      },
    },
  ],
  // Fotos oficiais: https://oggibikes.com.br/bike/hacker-sport/
  // Branco/vermelho e preto/vermelho também documentados por revendedores.
  hacker: [
    {
      name: "Verde-oliva / laranja",
      image: oggiHacker,
      photoFrame: {
        wheelSpan: 0.9757,
        wheelCenter: 0.5,
        wheelBottom: 0.994,
        wheels: [
          [0.2074, 0.7012, 0.1949, 0.2892],
          [0.7908, 0.7053, 0.196, 0.2885],
        ],
      },
    },
    {
      name: "Azul / vermelho",
      image: hackerAzul,
      photoFrame: {
        wheelSpan: 0.9232,
        wheelCenter: 0.5026,
        wheelBottom: 0.8831,
        wheels: [
          [0.2228, 0.6097, 0.1825, 0.2727],
          [0.7777, 0.6055, 0.1856, 0.2737],
        ],
      },
    },
    {
      name: "Branco / vermelho",
      image: hackerBranco,
      photoFrame: {
        wheelSpan: 0.8633,
        wheelCenter: 0.4933,
        wheelBottom: 0.885,
        wheels: [
          [0.2342, 0.6189, 0.1735, 0.2585],
          [0.7533, 0.6156, 0.1691, 0.2557],
        ],
      },
    },
    {
      name: "Grafite / vermelho",
      image: hackerVermelho,
      photoFrame: {
        wheelSpan: 0.9179,
        wheelCenter: 0.52,
        wheelBottom: 0.8784,
        wheels: [
          [0.2438, 0.6019, 0.1833, 0.2722],
          [0.7929, 0.6057, 0.1846, 0.2722],
        ],
      },
    },
    {
      name: "Grafite / verde",
      image: hackerVerde,
      photoFrame: {
        wheelSpan: 0.9168,
        wheelCenter: 0.5195,
        wheelBottom: 0.8784,
        wheels: [
          [0.2439, 0.6018, 0.1832, 0.2723],
          [0.7928, 0.6056, 0.1847, 0.2722],
        ],
      },
    },
    {
      name: "Grafite / amarelo",
      image: hackerAmarelo,
      photoFrame: {
        wheelSpan: 0.9179,
        wheelCenter: 0.52,
        wheelBottom: 0.8784,
        wheels: [
          [0.2438, 0.6018, 0.1833, 0.2722],
          [0.7929, 0.6057, 0.1846, 0.2722],
        ],
      },
    },
    {
      name: "Grafite / rosa",
      image: hackerRosa,
      photoFrame: {
        wheelSpan: 0.9179,
        wheelCenter: 0.52,
        wheelBottom: 0.8784,
        wheels: [
          [0.2438, 0.6018, 0.1833, 0.2722],
          [0.7929, 0.6057, 0.1846, 0.2722],
        ],
      },
    },
    {
      name: "Laranja / verde",
      image: hackerLaranja,
      photoFrame: {
        wheelSpan: 0.92,
        wheelCenter: 0.5158,
        wheelBottom: 0.8815,
        wheels: [
          [0.2373, 0.6067, 0.1816, 0.274],
          [0.7897, 0.6036, 0.1847, 0.2724],
        ],
      },
    },
    {
      name: "Preto / vermelho",
      image: hackerPreto,
      photoFrame: {
        wheelSpan: 0.9883,
        wheelCenter: 0.4988,
        wheelBottom: 0.9234,
        wheels: [
          [0.2024, 0.6581, 0.1988, 0.2652],
          [0.7941, 0.6576, 0.1989, 0.2658],
        ],
      },
    },
  ],
  // Pinturas de referência da linha Nero 6. O quadro exato da montagem azul
  // precisa ser confirmado pela loja: https://absolutebikes.com.br/absolute-nero-6-o-quadro-de-mtb-mais-vendido-da-marca-chega-a-sexta-geracao/
  absolute: [
    {
      name: "Azul / prata",
      image: absoluteAzul,
      photoFrame: {
        wheelSpan: 0.9746,
        wheelCenter: 0.5005,
        wheelBottom: 0.9955,
        wheels: [
          [0.2054, 0.7019, 0.193, 0.2907],
          [0.7874, 0.7027, 0.1991, 0.2929],
        ],
      },
    },
    {
      name: "Amarelo / branco",
      image: absoluteAmarelo,
      photoFrame: {
        wheelSpan: 0.9765,
        wheelCenter: 0.5005,
        wheelBottom: 0.9924,
        wheels: [
          [0.2055, 0.6981, 0.1934, 0.2917],
          [0.7888, 0.6987, 0.1992, 0.2943],
        ],
      },
      illustrative: true,
    },
    {
      name: "Branco / preto",
      image: absoluteBranco,
      photoFrame: {
        wheelSpan: 0.9785,
        wheelCenter: 0.5005,
        wheelBottom: 0.9924,
        wheels: [
          [0.2052, 0.6977, 0.1939, 0.2912],
          [0.7889, 0.6996, 0.1998, 0.2935],
        ],
      },
      illustrative: true,
    },
    {
      name: "Grafite / preto",
      image: absoluteGrafite,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.5,
        wheelBottom: 0.9955,
        wheels: [
          [0.2044, 0.6997, 0.1934, 0.2907],
          [0.789, 0.7013, 0.1991, 0.294],
        ],
      },
      illustrative: true,
    },
    {
      name: "Prata / verde",
      image: absolutePrata,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9924,
        wheels: [
          [0.2054, 0.6977, 0.193, 0.291],
          [0.7873, 0.6992, 0.1998, 0.294],
        ],
      },
      illustrative: true,
    },
    {
      name: "Preto / branco",
      image: absolutePreto,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.997,
        wheels: [
          [0.2058, 0.7028, 0.194, 0.2925],
          [0.7877, 0.7039, 0.1999, 0.2948],
        ],
      },
      illustrative: true,
    },
    {
      name: "Roxo / prata",
      image: absoluteRoxo,
      photoFrame: {
        wheelSpan: 0.9806,
        wheelCenter: 0.5005,
        wheelBottom: 1.0,
        wheels: [
          [0.2044, 0.7037, 0.1938, 0.2923],
          [0.7904, 0.7036, 0.2, 0.2954],
        ],
      },
      illustrative: true,
    },
    {
      name: "Vermelho / branco / preto",
      image: absoluteVermelho,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.5,
        wheelBottom: 0.9924,
        wheels: [
          [0.205, 0.6988, 0.193, 0.2915],
          [0.7887, 0.6991, 0.1988, 0.2943],
        ],
      },
      illustrative: true,
    },
  ],
  // GTI RSX: https://www.timbobikestore.com.br/bicicletas/mtb/aro-29/bicicleta-mtb-gti-rsx-21v
  // Combinações de pintura: catálogo GTI RSX do revendedor Sparkbike.
  gti: [
    {
      name: "Azul-marinho",
      image: gtiAzul,
      photoFrame: {
        wheelSpan: 0.9736,
        wheelCenter: 0.5,
        wheelBottom: 0.994,
        wheels: [
          [0.2212, 0.698, 0.2076, 0.2944],
          [0.7936, 0.7008, 0.1931, 0.2894],
        ],
      },
    },
    {
      name: "Amarelo neon",
      image: gtiAmarelo,
      photoFrame: {
        wheelSpan: 0.9755,
        wheelCenter: 0.501,
        wheelBottom: 0.9909,
        wheels: [
          [0.2191, 0.696, 0.2058, 0.2944],
          [0.7951, 0.6984, 0.1932, 0.2876],
        ],
      },
      illustrative: true,
    },
    {
      name: "Azul Signus",
      image: gtiAzulSignus,
      photoFrame: {
        wheelSpan: 0.9744,
        wheelCenter: 0.5005,
        wheelBottom: 0.9909,
        wheels: [
          [0.2192, 0.6956, 0.2061, 0.2935],
          [0.7944, 0.6985, 0.1932, 0.2897],
        ],
      },
      illustrative: true,
    },
    {
      name: "Branco",
      image: gtiBranco,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.501,
        wheelBottom: 0.9924,
        wheels: [
          [0.2185, 0.6977, 0.2061, 0.2933],
          [0.7957, 0.6989, 0.1933, 0.2879],
        ],
      },
      illustrative: true,
    },
    {
      name: "Cinza-chumbo",
      image: gtiCinza,
      photoFrame: {
        wheelSpan: 0.9734,
        wheelCenter: 0.5,
        wheelBottom: 0.9894,
        wheels: [
          [0.2193, 0.6951, 0.206, 0.2925],
          [0.7934, 0.6963, 0.1933, 0.287],
        ],
      },
      illustrative: true,
    },
    {
      name: "Laranja / preto",
      image: gtiLaranjaPreto,
      photoFrame: {
        wheelSpan: 0.9775,
        wheelCenter: 0.501,
        wheelBottom: 0.9924,
        wheels: [
          [0.22, 0.6965, 0.2071, 0.2944],
          [0.7944, 0.6975, 0.1948, 0.2881],
        ],
      },
      illustrative: true,
    },
    {
      name: "Laranja / roxo",
      image: gtiLaranjaRoxo,
      photoFrame: {
        wheelSpan: 0.9744,
        wheelCenter: 0.5005,
        wheelBottom: 0.9894,
        wheels: [
          [0.2191, 0.6955, 0.2061, 0.2933],
          [0.7937, 0.6983, 0.1935, 0.2894],
        ],
      },
      illustrative: true,
    },
    {
      name: "Preto",
      image: gtiPreto,
      photoFrame: {
        wheelSpan: 0.9734,
        wheelCenter: 0.5,
        wheelBottom: 0.9894,
        wheels: [
          [0.2204, 0.6954, 0.2067, 0.2936],
          [0.7938, 0.6961, 0.1927, 0.2872],
        ],
      },
      illustrative: true,
    },
    {
      name: "Rosa-goiaba",
      image: gtiRosa,
      photoFrame: {
        wheelSpan: 0.9744,
        wheelCenter: 0.5005,
        wheelBottom: 0.9894,
        wheels: [
          [0.2208, 0.6953, 0.2076, 0.2933],
          [0.7929, 0.6945, 0.1944, 0.2866],
        ],
      },
      illustrative: true,
    },
  ],
} satisfies Record<string, readonly CatalogBikeColor[]>;
