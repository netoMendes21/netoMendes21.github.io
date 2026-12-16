import type { StoreConfig } from "../../loja/types.ts";
import logo from "./logo.webp";
import wehawk01 from "./bikes/wehawk-01.webp";
import infantilRosa from "./bikes/infantil-rosa.webp";
import "./theme.css";

const address = {
  street: "Rua Antônio Siqueira da Rocha, 26 · Vivendas do Coqueiro I",
  city: "Campos dos Goytacazes/RJ",
};
const mapQuery = encodeURIComponent(`${address.street.replace(" · ", ", ")}, ${address.city}`);
const whatsappNumber = "(22) 99727-2749";

const config: StoreConfig = {
  name: "Mania de Bike",
  tagline: "Loja e oficina de bikes e bicicletas elétricas em Campos",
  logo,
  favicon: logo,
  lineName: "Mania",
  locale: "pt-BR",
  currency: "BRL",
  fonts: { sans: "Inter Tight", serif: "Newsreader" },
  stage: { background: "#f8f4ef", ink: "#221f1c" },
  autoplay: { enabled: true, idleMs: 5000 },
  catalog: {
    url: "https://www.instagram.com/maniadebikeoficial/",
    label: "Consultar no Instagram",
    information: {
      ...address,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      email: "dyovannasimao6@gmail.com",
      whatsappNumber,
      whatsappUrl: `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`,
    },
  },
  models: [
    {
      id: "wehawk-01",
      brand: "Wehawk",
      name: "01",
      category: "Bicicleta elétrica",
      image: wehawk01,
      palette: { surface: "#b5bdc5", surfaceHi: "#a6b0b9", button: "#343b42", tint: "#e0e3e6", onSurface: "#1d2125", accent: "#3f4750" },
      description: "Bicicleta elétrica branca e cinza com cesta dianteira, carenagem com farol, retrovisores e bagageiro. Na promoção de fim de ano da loja ela sai por R$ 4.999,99 à vista ou no Pix. Pronta para sair rodando.",
      specs: [
        { label: "Motor", value: "500 W" },
        { label: "Bateria", value: "Removível" },
        { label: "Autonomia", value: "Até 40 km" },
        { label: "Acessórios", value: "Cesta, retrovisores e bagageiro" },
      ],
    },
    {
      id: "infantil-rosa",
      brand: "Infantil",
      name: "Rosa com Cesta",
      category: "Infantil · Aro 20",
      image: infantilRosa,
      palette: { surface: "#e198bd", surfaceHi: "#db84b0", button: "#55203b", tint: "#f1d5e3", onSurface: "#301221", accent: "#682747" },
      description: "Bike infantil rosa com cestinha dianteira, guidão alto e adesivos de flores. Uma bike leve e alegre para as meninas pedalarem na rua e no parque. Consulte o tamanho ideal na loja.",
      specs: [
        { label: "Cor", value: "Rosa com flores" },
        { label: "Rodas", value: "Aro 20 · aros prata" },
        { label: "Acessórios", value: "Cesta dianteira" },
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
    aboutTitle: "Mania de Bike",
    aboutText: "Loja e oficina de bikes em Campos dos Goytacazes, especialista em bicicleta elétrica. Peças, revisões e consertos, com entrega em casa e pagamento na entrega.",
    emptyBag: "Sua sacola está vazia.",
    total: "Total",
    checkout: "Finalizar",
    remove: "Remover",
    added: "{model} foi para a sacola",
  },
};

export default config;
