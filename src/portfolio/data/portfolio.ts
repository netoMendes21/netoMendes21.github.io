import calculadoraImc from "../assets/images/calculadora-imc.png";
import listaPaises from "../assets/images/lista-paises.png";
import ecommerce from "../assets/images/ecommerce-site-cut.svg";

export interface Skill {
  name: string;
  icon: string;
}

export interface Project {
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
}

export type ContactIcon = "whatsapp" | "mail" | "linkedin" | "github";

export interface ContactLink {
  icon: ContactIcon;
  href: string;
  label: string;
  title: string;
  external: boolean;
}

const simpleIcon = (slug: string, color: string) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const skills: Skill[] = [
  { name: "JavaScript", icon: simpleIcon("javascript", "F7DF1E") },
  { name: "TypeScript", icon: simpleIcon("typescript", "3178C6") },
  { name: "React", icon: simpleIcon("react", "61DAFB") },
  { name: "Node.js", icon: simpleIcon("nodedotjs", "5FA04E") },
  { name: "MySQL", icon: simpleIcon("mysql", "4479A1") },
  { name: "Docker", icon: simpleIcon("docker", "2496ED") },
  { name: "Kotlin", icon: simpleIcon("kotlin", "7F52FF") },
  { name: "Android", icon: simpleIcon("android", "A4C639") },
];

export const projects: Project[] = [
  {
    category: "Saúde",
    title: "Calculadora de IMC",
    description:
      "Uma ferramenta simples para calcular o Índice de Massa Corporal a partir de peso e altura, apresentando o resultado de forma rápida e fácil de entender.",
    image: calculadoraImc,
    imageAlt: "Tela da calculadora de IMC",
    liveUrl: "https://projeto-calculadora-imc-mu.vercel.app/",
    repoUrl: "https://github.com/netoMendes21/Calculadora-IMC",
  },
  {
    category: "Explorando os Países",
    title: "Catálogo de Países",
    description:
      "Uma interface para explorar países e suas informações, organizada para tornar a consulta mais prática e a navegação mais clara.",
    image: listaPaises,
    imageAlt: "Tela de uma lista de países",
    liveUrl: "https://mp-lista-de-paises-next-nine.vercel.app/",
    repoUrl: "https://github.com/netoMendes21/Lista-de-Paises",
  },
  {
    category: "Loja Virtual",
    title: "Bruno Importados",
    description:
      "Loja virtual demonstrativa de camisas, kits e roupas de treino. Reúne vitrine de produtos, busca, filtros, seleção de tamanho e carrinho persistente, com checkout ilustrativo e alternância entre tema claro e escuro.",
    image: ecommerce,
    imageAlt: "Recorte da página inicial da loja Bruno Importados",
    liveUrl: "https://e-commerce-bruno-importados.vercel.app/",
    repoUrl: "https://github.com/netoMendes21/E-commerce-Bruno-importados",
  },
];

export const contactLinks: ContactLink[] = [
  {
    icon: "whatsapp",
    href: "https://wa.me/5522998866413",
    label: "Conversar pelo WhatsApp",
    title: "WhatsApp",
    external: true,
  },
  {
    icon: "mail",
    href: "mailto:jlmendesneto@hotmail.com",
    label: "Enviar e-mail para jlmendesneto@hotmail.com",
    title: "E-mail",
    external: false,
  },
  {
    icon: "linkedin",
    href: "https://www.linkedin.com/in/joseluizneto/",
    label: "Perfil no LinkedIn",
    title: "LinkedIn",
    external: true,
  },
  {
    icon: "github",
    href: "https://github.com/netoMendes21",
    label: "Perfil no GitHub",
    title: "GitHub",
    external: true,
  },
];
