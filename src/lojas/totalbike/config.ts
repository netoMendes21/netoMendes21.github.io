import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import caloiMobylette from "./bikes/caloi-mobylette.webp";
import v8Pro from "./bikes/v8-pro.webp";
import v29Pro from "./bikes/v29-pro.webp";
import scooterRetro from "./bikes/scooter-retro.webp";
import freerideRoxa from "./bikes/freeride-roxa.webp";
import "./theme.css";

const address = {
  street: "Av. Padre José de Anchieta, 1315",
  city: "Guarapari/ES",
};
const mapQuery = encodeURIComponent(`${address.street}, ${address.city}`);
const whatsappNumber = "(27) 99747-3418";

const config: StoreConfig = {
  name: "Total Bike",
  tagline: "Sua loja de bicicletas em Guarapari há mais de 28 anos",
  logo,
  favicon: logo,
  lineName: "Total",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f7f3f1", ink: "#231c1d" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/total.bike/",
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
      id: "caloi-mobylette",
      brand: "Caloi",
      name: "Mobylette",
      category: "Bicicleta elétrica",
      image: caloiMobylette,
      palette: { surface: "#98aee1", surfaceHi: "#849fdb", button: "#203055", tint: "#d5ddf1", onSurface: "#121b30", accent: "#273b68" },
      description: "A elétrica retrô da Caloi, com quadro azul estilo moto, banco longo, farol redondo e pneus largos aro 20. Chegou na loja por R$ 4.999. Confirme as cores e a disponibilidade.",
      specs: [
        { label: "Estilo", value: "Retrô · moto" },
        { label: "Rodas", value: "Aro 20 · pneus largos" },
        { label: "Suspensão", value: "Dianteira" },
        { label: "Freios", value: "A disco" },
        { label: "Banco", value: "Longo, para dois" },
      ],
    },
    {
      id: "v8-pro",
      brand: "V8",
      name: "Pro",
      category: "Bicicleta elétrica · Fat",
      image: v8Pro,
      palette: { surface: "#cdbaac", surfaceHi: "#c4ad9c", button: "#49382c", tint: "#eae2dc", onSurface: "#292019", accent: "#594436" },
      description: "E-bike estilo moto, preta, com banco caramelo, bateria no quadro, amortecedor traseiro e pneus fat. Conforto para rodar na orla e na cidade. Consulte potência e autonomia na loja.",
      specs: [
        { label: "Rodas", value: "Aro 20 · pneus fat" },
        { label: "Suspensão", value: "Dianteira e traseira" },
        { label: "Bateria", value: "No quadro" },
        { label: "Banco", value: "Longo · caramelo" },
      ],
    },
    {
      id: "v29-pro",
      brand: "V29",
      name: "Pro",
      category: "Bicicleta elétrica · Fat",
      image: v29Pro,
      palette: { surface: "#d4a5a9", surfaceHi: "#cc9499", button: "#4f262a", tint: "#edd9db", onSurface: "#2d1617", accent: "#602e33" },
      description: "E-bike preta estilo moto, com farol, retrovisores e bateria grande no quadro. A loja a anuncia com o dobro de autonomia, para ir mais longe sem recarregar. Peça os números de potência e autonomia no WhatsApp.",
      specs: [
        { label: "Destaque", value: "Dobro de autonomia" },
        { label: "Rodas", value: "Pneus fat" },
        { label: "Acessórios", value: "Farol e retrovisores" },
        { label: "Suspensão", value: "Dianteira" },
      ],
    },
    {
      id: "scooter-retro",
      brand: "Scooter",
      name: "Retrô Creme",
      category: "Mobilidade elétrica",
      image: scooterRetro,
      palette: { surface: "#dbc79f", surfaceHi: "#d4bc8c", button: "#554320", tint: "#f0e7d6", onSurface: "#302612", accent: "#685227" },
      description: "Scooter elétrica de estilo italiano, cor creme, com banco caramelo, piso xadrez, retrovisores cromados e farol redondo. O presente de Natal da Total Bike. Consulte autonomia e documentação na loja.",
      specs: [
        { label: "Estilo", value: "Retrô italiano" },
        { label: "Cor", value: "Creme com caramelo" },
        { label: "Acessórios", value: "Retrovisores e encosto" },
        { label: "Uso", value: "Cidade" },
      ],
    },
    {
      id: "freeride-roxa",
      brand: "Viking X",
      name: "Tuff Roxa",
      category: "Freeride",
      image: freerideRoxa,
      palette: { surface: "#c29fdb", surfaceHi: "#b68cd4", button: "#3f2055", tint: "#e5d6f0", onSurface: "#241230", accent: "#4d2768" },
      description: "Freeride roxa com aros roxos, suspensão dianteira e freios a disco, uma das bikes de manobra da vitrine. Geometria baixa e robusta para pular e brincar na rua. Veja as outras cores na loja.",
      specs: [
        { label: "Estilo", value: "Freeride" },
        { label: "Aros", value: "Roxos" },
        { label: "Suspensão", value: "Dianteira" },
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
    aboutTitle: "Total Bike",
    aboutText: "Loja de bicicletas em Guarapari há mais de 28 anos, com bikes nacionais e importadas, e-bikes e scooters. Centro técnico autorizado SRAM, RockShox e Manitou.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
