import resenhaClub from "../assets/projetos/resenha-club.webp";
import lineFins from "../assets/projetos/line-fins.webp";
import calculadoraImc from "../assets/projetos/calculadora-imc.webp";
import listaPaises from "../assets/projetos/lista-paises.webp";
import brunoImportados from "../assets/projetos/bruno-importados.webp";
import resenhaClubVideo from "../assets/projetos/resenha-club.mp4";
import lineFinsVideo from "../assets/projetos/line-fins.mp4";
import calculadoraImcVideo from "../assets/projetos/calculadora-imc.mp4";
import listaPaisesVideo from "../assets/projetos/lista-paises.mp4";
import brunoImportadosVideo from "../assets/projetos/bruno-importados.mp4";

interface Skill {
  name: string;
  icon: string;
}

export interface Project {
  category: string;
  title: string;
  description: string;
  /** Capa vertical, na proporção de 840 × 1077. */
  image: string;
  /** Projeto em uso, sem som, na mesma proporção da capa. */
  video: string;
  liveUrl: string;
  /** Sem este campo, o card não mostra o botão do repositório (código privado). */
  repoUrl?: string;
}

type ContactIcon = "whatsapp" | "mail" | "linkedin" | "github";

interface ContactLink {
  icon: ContactIcon;
  href: string;
  label: string;
  title: string;
  external: boolean;
}

const simpleIcon = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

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
    category: "Barbearia",
    title: "Resenha Club",
    description:
      "Aplicativo para barbearias com agendamento, planos e gestão. Na demonstração, você entra como cliente ou como gestor.",
    image: resenhaClub,
    video: resenhaClubVideo,
    // Com ?demo, tudo roda no navegador do visitante, sem tocar no banco real nem enviar SMS.
    liveUrl: "https://projeto-barbearia-plum.vercel.app/?demo",
  },
  {
    category: "Loja de Surf",
    title: "Line Fins Quilhas",
    description:
      "Loja virtual de quilhas de surf FCS e Futures, com busca, sacola e pedido que segue pronto para o WhatsApp.",
    image: lineFins,
    video: lineFinsVideo,
    liveUrl: "https://line-fins-quilhas.vercel.app/",
  },
  {
    category: "Saúde",
    title: "Calculadora de IMC",
    description:
      "Calcula o Índice de Massa Corporal a partir do peso e da altura, com um resultado rápido e fácil de entender.",
    image: calculadoraImc,
    video: calculadoraImcVideo,
    liveUrl: "https://projeto-calculadora-imc-mu.vercel.app/",
    repoUrl: "https://github.com/netoMendes21/Calculadora-IMC",
  },
  {
    category: "Explorando os Países",
    title: "Catálogo de Países",
    description:
      "Uma interface para explorar países e suas informações, com consulta prática e navegação clara.",
    image: listaPaises,
    video: listaPaisesVideo,
    liveUrl: "https://mp-lista-de-paises-next-nine.vercel.app/",
    repoUrl: "https://github.com/netoMendes21/Lista-de-Paises",
  },
  {
    category: "Loja Virtual",
    title: "Bruno Importados",
    description:
      "Loja demonstrativa de camisas, kits e roupas de treino, com busca, filtros, carrinho e tema claro e escuro.",
    image: brunoImportados,
    video: brunoImportadosVideo,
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
