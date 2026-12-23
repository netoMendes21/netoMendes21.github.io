import type { CatalogBikeColor, StoreConfig } from "../../loja/types.ts";
import logo from "./logo-zebike-transparente.webp";
import favicon from "./logo.webp";
import campaignAvatar from "./avatar-ze-ciclista.svg";
import deliveryDriver from "./ze-motorista.webp";
import { bikeColors } from "./bike-colors.ts";
import selim from "./produtos/selim.webp";
import pedais from "./produtos/pedais.webp";
import bomba from "./produtos/bomba.webp";
import oficina from "./oficina.webp";
import "./theme.css";
import "./motion.css";

const address = {
  street: "Av. Alberto Torres, 134 · Centro",
  city: "Campos dos Goytacazes/RJ",
};
const mapQuery = encodeURIComponent(`${address.street.replace(" · ", ", ")}, ${address.city}`);
/** Recebe os pedidos e as consultas feitos pelos botões do site. */
const whatsappNumber = "(22) 2733-6184";
/** Contato da loja física, exibido só no rodapé. */
const physicalStoreNumber = "(22) 99882-2868";
const whatsappUrl = (number: string) => `https://wa.me/55${number.replace(/\D/g, "")}`;

/** A primeira cor da lista é a que representa o modelo na vitrine. */
const colorOptions = (colors: readonly CatalogBikeColor[]) => ({
  image: colors[0].image,
  color: colors[0].name,
  colors,
});

const config: StoreConfig = {
  name: "Zé Bike & Fitness",
  tagline: "Bicicletas e equipamentos fitness no Centro de Campos",
  logo,
  favicon,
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
      avatar: campaignAvatar,
      avatarSpeech: "Pedalar é tudo de bom!",
      deliveryNotice: "Buscamos e entregamos a sua bike na sua residência",
      deliveryHighlight: "Venha para a Zé Bike!",
      deliveryDriver,
    },
    sections: {
      products: [
        {
          id: "selim",
          name: "Selim esportivo",
          category: "Conforto",
          description:
            "Formato anatômico e revestimento texturizado para o conforto durante as pedaladas.",
          image: selim,
          price: 89,
        },
        {
          id: "pedais",
          name: "Pedais plataforma",
          category: "Componentes",
          description: "Par de pedais com plataforma ampla e pinos que ajudam a manter o pé firme.",
          image: pedais,
          price: 129,
        },
        {
          id: "bomba",
          name: "Bomba de encher",
          category: "Ferramentas",
          description: "Bomba de piso com manômetro para facilitar a calibragem dos pneus.",
          image: bomba,
          price: 79,
        },
      ],
      services: [
        {
          id: "revisao",
          name: "Revisão geral",
          description:
            "Conferência das peças, lubrificação e ajustes para manter sua bicicleta em boas condições.",
        },
        {
          id: "ajustes",
          name: "Regulagem de freios e câmbio",
          description:
            "Ajustes nos freios e na transmissão para pedalar com segurança e trocar marchas com facilidade.",
        },
        {
          id: "montagem",
          name: "Montagem e troca de peças",
          description:
            "Instalação de componentes e acessórios conforme as necessidades da sua bike.",
        },
        {
          id: "entrega",
          name: "Busca e entrega",
          description:
            "A loja busca sua bicicleta na sua residência e combina a devolução com você.",
        },
      ],
      workshopImage: oficina,
    },
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      openingHours: "Segunda a sexta-feira: 8h às 18h",
      whatsappNumber,
      whatsappUrl: whatsappUrl(whatsappNumber),
      physicalStoreWhatsapp: { number: physicalStoreNumber, url: whatsappUrl(physicalStoreNumber) },
    },
  },
  models: [
    {
      id: "freeride-laranja",
      brand: "Viking X",
      name: "Freeride",
      category: "Freeride",
      ...colorOptions(bikeColors.freeride),
      offer: { originalPrice: 2299, salePrice: 1699 },
      palette: {
        surface: "#ffc188",
        surfaceHi: "#ffb270",
        button: "#ff861c",
        tint: "#fff0e2",
        onSurface: "#302013",
        accent: "#ab4800",
      },
      description:
        "Freeride com quadro robusto, suspensão dianteira e freios a disco. As combinações de quadro, aros e acessórios podem variar conforme a montagem. Consulte a oferta no WhatsApp.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Aros da montagem fotografada", value: "VMAXX" },
        { label: "Suspensão", value: "Absolute · dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "viking-flame",
      brand: "Viking X",
      name: "Flame",
      category: "Freeride",
      ...colorOptions(bikeColors.flame),
      offer: { originalPrice: 2499, salePrice: 1899 },
      palette: {
        surface: "#d5f591",
        surfaceHi: "#c5ed73",
        button: "#b6ed25",
        tint: "#eff9da",
        onSurface: "#253309",
        accent: "#486700",
      },
      description:
        "Viking X cinza-grafite com pneus Flame, aros VMAXX, suspensão Absolute e freios a disco. Confira as opções de cor dos pneus e consulte as combinações de montagem na loja.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Pneus", value: "Flame · aro 26" },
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
      ...colorOptions(bikeColors.velloce),
      offer: { originalPrice: 4999, salePrice: 3799 },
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
      ...colorOptions(bikeColors.hacker),
      offer: { originalPrice: 2799, salePrice: 1999 },
      palette: {
        surface: "#c8d2a5",
        surfaceHi: "#b4c18e",
        button: "#3a482a",
        tint: "#e7ebda",
        onSurface: "#232e17",
        accent: "#465831",
      },
      description:
        "Mountain bike com suspensão dianteira e pneus cravados para pedais na cidade e em estradas de terra.",
      specs: [
        { label: "Cor", value: "Verde-oliva com grafismos laranja" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
      ],
    },
    {
      id: "absolute-azul",
      brand: "Absolute",
      name: "MTB",
      category: "Mountain bike · Cross-country",
      ...colorOptions(bikeColors.absolute),
      offer: { originalPrice: 3299, salePrice: 2499 },
      palette: {
        surface: "#b5c7ed",
        surfaceHi: "#a1b7e4",
        button: "#30477e",
        tint: "#e0e8f7",
        onSurface: "#233454",
        accent: "#344c85",
      },
      description:
        "Mountain bike com transmissão de uma coroa e pneus Pirelli Scorpion XC RC na montagem fotografada. As demais pinturas são referências da linha Nero 6. Confirme o modelo do quadro e a montagem na loja.",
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
      name: "RSX",
      category: "Mountain bike",
      ...colorOptions(bikeColors.gti),
      offer: { originalPrice: 1899, salePrice: 1399 },
      palette: {
        surface: "#b2c5d9",
        surfaceHi: "#9eb5ce",
        button: "#233c57",
        tint: "#e0e8f0",
        onSurface: "#192b41",
        accent: "#2e4967",
      },
      description:
        "Mountain bike com suspensão dianteira e pneus cravados. A montagem fotografada tem três coroas dianteiras.",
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
    aboutTitle: "Zé Bike & Fitness",
    aboutText:
      "Revenda e manutenção de bicicletas no Centro de Campos dos Goytacazes. Revenda autorizada Oggi e Movement Fitness, com pneus coloridos, peças e acessórios.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
