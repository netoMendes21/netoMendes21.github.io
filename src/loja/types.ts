/**
 * Contrato de uma loja de bicicletas.
 *
 * Cada loja é uma pasta em `src/lojas/<NomeDaLoja>/` com um `config.ts`
 * que exporta (default) um objeto `StoreConfig`. O nome da pasta vira a rota:
 *   src/lojas/lmbike/config.ts  →  https://portifolio-neto-mendes.vercel.app/lmbike/
 *
 * Nada aqui depende do portfólio: a loja tem fontes, cores, título e
 * favicon próprios.
 */

/** Paleta aplicada enquanto um modelo está em destaque. */
export interface ModelPalette {
  /** Cor da cápsula/painel atrás da bike. */
  surface: string;
  /** Letra-marca d'água dentro da cápsula (um tom acima de `surface`). */
  surfaceHi: string;
  /** Botão "+" de adicionar à sacola. */
  button: string;
  /** Fundo da opção selecionada no configurador e do brilho do cenário. */
  tint: string;
  /** Texto sobre a cápsula/painel. */
  onSurface: string;
  /** Botão "Voltar" e aba ativa do configurador. */
  accent: string;
}

export interface BikeModel {
  /** Identificador sem espaços, usado internamente (ex.: "air"). */
  id: string;
  /** Nome curto que aparece no título gigante (ex.: "Air"). */
  name: string;
  /** Preço em número (ex.: 2290 → R$ 2.290). */
  price: number;
  /**
   * Imagem da bike: PNG/WebP com FUNDO TRANSPARENTE, vista lateral virada
   * para a direita, proporção ~1,48:1 (recomendado 1480×1000 px), rodas
   * encostando na borda de baixo. Importe o arquivo no config.ts.
   */
  image: string;
  palette: ModelPalette;
}

export type PartIcon = "wheels" | "saddle" | "handlebar" | "basket";

export interface PartChoice {
  name: string;
  /** Miniatura com fundo transparente (ex.: rodas). Tem prioridade sobre `color`. */
  image?: string;
  /** Cor da bolinha quando não há imagem. */
  color?: string;
}

export interface BikePart {
  id: string;
  /** Título mostrado acima das opções (ex.: "Rodas"). */
  label: string;
  icon: PartIcon;
  choices: PartChoice[];
}

/** Textos usados por toda loja. */
export interface CatalogCopy {
  /** Link do menu que volta para a vitrine. */
  navBikes: string;
  /** Link do menu que abre a ficha técnica ou o configurador. */
  navParts: string;
  /** Link do menu que abre o "Sobre". */
  navAbout: string;
  price: string;
  back: string;
  aboutTitle: string;
  aboutText: string;
}

/** Textos da loja com configurador e sacola. */
export interface StoreCopy extends CatalogCopy {
  /** Rótulo da sacola (o número é adicionado automaticamente). */
  bag: string;
  /** Título do configurador: "<configureTitle> <em>configureTitleEm</em>". */
  configureTitle: string;
  configureTitleEm: string;
  emptyBag: string;
  total: string;
  checkout: string;
  remove: string;
  /** Aviso rápido após adicionar (o nome do modelo entra no lugar de {model}). */
  added: string;
}

/**
 * Vitrine do catálogo:
 *   "simple"  → carrossel parado, com botão de ficha técnica (padrão);
 *   "gallery" → carrossel com setas nas laterais e galeria abaixo;
 *   "rolling" → bikes que chegam rodando, menu fixo por seções e galeria.
 */
export type Showcase = "simple" | "gallery" | "rolling";

/** Visual pronto sobre a vitrine "rolling": com ele, o `theme.css` da loja só define cores. */
type Look = "sport";

interface StoreIdentity {
  /** Nome da loja (logo em texto, título da aba). */
  name: string;
  /** Frase curta para a aba do navegador e para a descrição da página. */
  tagline: string;
  /** Logo em imagem (opcional). Sem ela, o `name` aparece em texto. */
  logo?: string;
  alternateLogo?: string;
  /** A logo é só um símbolo: o menu do visual "sport" escreve o nome da loja ao lado. */
  logoIsSymbol?: boolean;
  /** Ícone da aba (opcional). */
  favicon?: string;
  /** Nome da linha de bikes que antecede o modelo no título (ex.: "Fold"). */
  lineName: string;

  locale: string;
  currency: string;

  /** Fontes do Google Fonts. `serif` é usada em itálico nos destaques. */
  fonts: { sans: string; serif: string; display?: string };

  /** Cores do cenário (fundo e texto). */
  stage: { background: string; ink: string };
  /** Fundo e texto do modo escuro. Sem ele, a loja não mostra o botão de tema. */
  darkStage?: { background: string; ink: string };

  /** Troca automática de modelo quando o visitante fica parado. */
  autoplay?: { enabled: boolean; idleMs: number };
}

/** Campanha exibida no topo da galeria. */
export interface CatalogPromotion {
  heading: string;
  emphasis: string;
  avatar?: string;
  /** Descrição do mascote para leitores de tela. */
  avatarAlt?: string;
  avatarSpeech?: string;
  /** Com este texto, a tarja animada de busca e entrega aparece. */
  deliveryNotice?: string;
  deliveryHighlight?: string;
  deliveryDriver?: string;
  /** Nome escrito na lateral da caminhonete. */
  deliveryPlate?: string;
}

export interface CatalogContact {
  url: string;
  label: string;
  banner?: string;
  promotion?: CatalogPromotion;
  /** Frase curta em destaque na vitrine "rolling" (condição de pagamento, cidade), para lojas sem ofertas. */
  heroNote?: { label: string; highlight: string };
  sections?: CatalogSections;
  information?: StoreInformation;
}

export interface CatalogSections {
  products: readonly {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    price: number;
  }[];
  services: readonly { id: string; name: string; description: string }[];
  workshopImage: string;
  /** Distribuidora parceira, com os produtos dela abaixo dos da loja. */
  partner?: CatalogPartner;
}

/** Produto da distribuidora, sem preço: a consulta é pelo contato da loja. */
export interface PartnerProduct {
  /** Código no catálogo da distribuidora, enviado na mensagem do WhatsApp. */
  id: string;
  brand: string;
  name: string;
  detail: string;
  image: string;
}

export interface CatalogPartner {
  name: string;
  logo: string;
  label: string;
  heading: string;
  emphasis: string;
  description: string;
  /** Cada grupo vira uma aba. */
  groups: readonly { name: string; products: readonly PartnerProduct[] }[];
}

export interface StoreInformation {
  greeting?: { message: string; avatar: string };
  whatsappIconOnly?: boolean;
  street?: string;
  city?: string;
  postalCode?: string;
  mapsUrl?: string;
  openingHours?: string;
  email?: string;
  /** Perfil exibido no rodapé. */
  instagram?: { handle: string; url: string };
  /** Telefone da loja, exibido no rodapé (ex.: "(27) 3063-8020"). */
  phone?: string;
  /** WhatsApp dos botões de consulta e pedido. */
  whatsappNumber?: string;
  whatsappUrl?: string;
  /** WhatsApp da loja física, quando é diferente do usado nos botões. Aparece só no rodapé. */
  physicalStoreWhatsapp?: { number: string; url: string };
}

export interface CatalogBike extends Omit<BikeModel, "price"> {
  brand: string;
  category: string;
  description: string;
  specs: { label: string; value: string }[];
  offer?: { originalPrice: number; salePrice: number };
  /** Cor selecionada ou fotografada, usada nas consultas do catálogo. */
  color?: string;
  colors?: readonly CatalogBikeColor[];
}

/** Centro e raios da roda, relativos à largura e à altura da foto: [x, y, raioX, raioY]. */
export type BikeWheel = readonly [x: number, y: number, radiusX: number, radiusY: number];
export type BikeWheels = readonly [rear: BikeWheel, front: BikeWheel];

export interface CatalogBikeColor {
  name: string;
  image: string;
  /** Medidas das rodas relativas à largura e à altura do arquivo original. */
  photoFrame?: {
    wheelSpan: number;
    wheelCenter: number;
    wheelBottom: number;
    /** Pequena correção de inclinação da fotografia, em graus. */
    rotation?: number;
    /** Posição das rodas na foto. Com ela, as rodas giram quando a bike anda. */
    wheels?: BikeWheels;
    /** Trecho do pneu traseiro atrás de um bagageiro, em graus no sentido horário a partir do topo (entre 134 e 360). */
    rearRack?: readonly [from: number, to: number];
    /** Trecho do pneu dianteiro atrás do garfo e do freio, em graus, quando foge do padrão [326, 353]. */
    fork?: readonly [from: number, to: number];
  };
  /** Fotos de catálogo e simulações de montagem dependem de confirmação na loja. */
  illustrative?: boolean;
}

export interface ConfigurableStore extends StoreIdentity {
  catalog?: never;
  showcase?: never;
  road?: never;
  models: BikeModel[];
  parts: BikePart[];
  copy: StoreCopy;
  /** Número com DDI e DDD, só dígitos (ex.: "5522999999999"). Ativa "Finalizar pelo WhatsApp". */
  whatsapp?: string;
}

export interface CatalogStore extends StoreIdentity {
  /** Vitrine com ficha do modelo e contato direto. */
  catalog: CatalogContact;
  showcase?: Showcase;
  look?: Look;
  /** Faixa da pista que anda junto com as bikes na vitrine "rolling". */
  road?: boolean;
  models: CatalogBike[];
  parts?: never;
  copy: CatalogCopy;
}

export type StoreConfig = ConfigurableStore | CatalogStore;
