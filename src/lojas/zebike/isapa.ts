/**
 * Seleção do catálogo 2026 da ISAPA, distribuidora parceira da loja.
 * O `id` é o código do produto na ISAPA e o nome da foto em `isapa/<código>.webp`.
 * O catálogo não traz preços: a consulta é pelo WhatsApp.
 */
import type { CatalogPartner, PartnerProduct } from "../../loja/types.ts";
import logo from "./isapa/logo-isapa.webp";

const photos = import.meta.glob<string>("./isapa/[0-9]*.webp", { eager: true, import: "default" });

const product = (id: string, brand: string, name: string, detail: string): PartnerProduct => ({
  id,
  brand,
  name,
  detail,
  image: photos[`./isapa/${id}.webp`],
});

export const isapa: CatalogPartner = {
  name: "ISAPA",
  logo,
  label: "Distribuidora parceira",
  heading: "Peças das marcas",
  emphasis: "que você pedala",
  description:
    "Absolute, Oggi, GTI, Viking X, Pirelli e outras marcas. Escolha o produto e consulte preço e disponibilidade pelo WhatsApp.",
  groups: [
    {
      name: "Quadros e garfos",
      products: [
        product("57978", "Viking X", "Quadro Tuff X-25", "Aro 26 · alumínio · roxo metálico"),
        product("82788", "GTI", "Quadro RSX", "Aro 29 · alumínio · azul fosco"),
        product("57512", "Absolute", "Quadro Nero 6", "Aro 29 · alumínio · azul"),
        product("82258", "Absolute", "Quadro Hera", "Aro 29 · alumínio · rosa"),
        product("57706", "Absolute", "Garfo Wild 34 Air 2", "Aro 29 · 100 mm · com trava"),
        product("54111", "Absolute", "Garfo Brutus DJ Pro", "Aro 26 · 100 mm · com regulagem"),
      ],
    },
    {
      name: "Rodas e pneus",
      products: [
        product("85608", "Vzan", "Aro VMAXX SL", "Aro 26 · 36 furos · laranja neon"),
        product("82858", "Vzan", "Aro VMAXX Stunt", "Aro 26 · 36 furos · roxo cromado"),
        product("59174", "Kenda", "Pneu Flame", "26 × 2.125 · azul"),
        product("59048", "Pirelli", "Pneu Scorpion XC RC", "29 × 2.40 · kevlar"),
        product("59957", "Pirelli", "Pneu P Zero Race", "700 × 28c · kevlar · tubeless"),
        product("55027", "Absolute", "Cubos Brutus DJ", "Dianteiro e traseiro · 32 furos"),
      ],
    },
    {
      name: "Transmissão e freios",
      products: [
        product("53341", "Absolute", "Câmbio traseiro Wild 2", "12 velocidades"),
        product("54244", "Absolute", "Cassete 11-50 dentes", "12 velocidades"),
        product("55337", "GTI", "Kit de transmissão", "21 velocidades"),
        product("51507", "KMC", "Corrente X11", "11 velocidades · 118 elos"),
        product("82389", "Gantech", "Gancheira Oggi Hacker", "Com parafuso e bucha"),
        product("52451", "Absolute", "Freio a disco Brutus", "Hidráulico · dianteiro e traseiro"),
      ],
    },
    {
      name: "Guidão, pedal e selim",
      products: [
        product("57459", "Viking X", "Manopla BMX", "160 mm · roxa e preta"),
        product("54817", "Absolute", "Guidão Brutus 50", "Alumínio · 780 mm"),
        product("56782", "Absolute", "Suporte de guidão", "Alumínio · 31.8 × 35 mm · furta-cor"),
        product("55012", "Absolute", "Pedal Brutus Flat", "Plataforma · alumínio · roxo"),
        product("57055", "Absolute", "Selim Prime Race 2", "148 mm · preto"),
        product("81542", "Selle Royal", "Selim Veloce", "Preto e cinza"),
      ],
    },
    {
      name: "Para o ciclista",
      products: [
        product("57884", "Absolute", "Capacete Wild 2", "Preto e vermelho"),
        product("55719", "GTI", "Óculos 9302", "Lente espelhada"),
        product("53013", "Absolute", "Luva Wild", "Dedo curto · preta e vermelha"),
        product("53898", "Absolute", "Sapatilha Prime 5", "Mountain bike · preta"),
        product("86575", "Absolute", "Camisa Classic Race", "Azul"),
        product("81624", "Oggi", "Meia Oggi", "Preta e laranja"),
      ],
    },
    {
      name: "Acessórios",
      products: [
        product("51859", "Absolute", "Farol Prime 1600", "3 LEDs · 7 modos · USB"),
        product("57850", "Absolute", "Pisca traseiro Wild", "4 modos · USB"),
        product("51470", "Absolute", "Cadeado U-Lock Monster", "180 × 245 mm · com chave"),
        product("82765", "GTI", "Garrafa GTI", "500 ml"),
        product("56974", "Absolute", "Bolsa de quadro", "Preta"),
        product("81276", "Oggi", "Protetor de quadro", "Neoprene · 24 × 9,5 cm"),
      ],
    },
    {
      name: "Ferramentas e limpeza",
      products: [
        product("56890", "Absolute", "Bomba de chão Nero 2", "160 PSI"),
        product("56827", "Absolute", "Canivete", "16 funções"),
        product("57840", "Absolute", "Kit de reparo tubeless", "5 reparos"),
        product("80104", "Algoo", "Desengraxante", "Com gatilho · 700 ml"),
        product("44595", "Finish Line", "Kit Premium Bike Care", "Limpeza e lubrificação"),
        product("55877", "Absolute", "Limpador de corrente", "Smartclean · vermelho"),
      ],
    },
    {
      name: "Infantil",
      products: [
        product("80367", "Absolute Kids", "Bicicleta Dino", "Aro 12 · com rodinhas"),
        product("80368", "Absolute Kids", "Bicicleta Tubarão", "Aro 12 · com rodinhas"),
        product("52202", "Absolute Kids", "Capacete Tuba", "Tubarão · azul"),
        product("52206", "Absolute Kids", "Capacete Roll", "Princesa · rosa"),
        product("52198", "Absolute Kids", "Kit de proteção Dino", "Capacete e protetores"),
        product("82911", "Absolute", "Cadeirinha dianteira", "Baby Bike · preta"),
      ],
    },
  ],
};
