/**
 * Contrato de uma loja de bicicletas.
 *
 * Cada loja é uma pasta em `src/lojas/<NomeDaLoja>/` com um `config.ts`
 * que exporta (default) um objeto `StoreConfig`. O nome da pasta vira a rota:
 *   src/lojas/lmbike/config.ts  →  https://netomendes21.github.io/lmbike/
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

export interface StoreCopy {
  /** Link do menu que volta para a vitrine. */
  navBikes: string;
  /** Link do menu que abre o configurador. */
  navParts: string;
  /** Link do menu que abre o "Sobre". */
  navAbout: string;
  /** Rótulo da sacola (o número é adicionado automaticamente). */
  bag: string;
  price: string;
  back: string;
  /** Título do configurador: "<configureTitle> <em>configureTitleEm</em>". */
  configureTitle: string;
  configureTitleEm: string;
  aboutTitle: string;
  aboutText: string;
  emptyBag: string;
  total: string;
  checkout: string;
  remove: string;
  /** Aviso rápido após adicionar (o nome do modelo entra no lugar de {model}). */
  added: string;
}

interface StoreIdentity {
  /** Nome da loja (logo em texto, título da aba). */
  name: string;
  /** Frase curta para a aba do navegador e para a descrição da página. */
  tagline: string;
  /** Logo em imagem (opcional). Sem ela, o `name` aparece em texto. */
  logo?: string;
  alternateLogo?: string;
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

  /** Troca automática de modelo quando o visitante fica parado. */
  autoplay?: { enabled: boolean; idleMs: number };

  /** Número com DDI e DDD, só dígitos (ex.: "5522999999999"). Ativa "Finalizar pelo WhatsApp". */
  whatsapp?: string;

  copy: StoreCopy;
}

/** Campanha exibida no topo da galeria. */
export interface CatalogPromotion {
  heading: string;
  emphasis: string;
  avatar?: string;
  avatarSpeech?: string;
  /** Com este texto, a tarja animada de busca e entrega aparece. */
  deliveryNotice?: string;
  deliveryHighlight?: string;
  deliveryDriver?: string;
}

export interface CatalogContact {
  url: string;
  label: string;
  banner?: string;
  promotion?: CatalogPromotion;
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
  };
  /** Fotos de catálogo e simulações de montagem dependem de confirmação na loja. */
  illustrative?: boolean;
}

export interface ConfigurableStore extends StoreIdentity {
  catalog?: never;
  models: BikeModel[];
  parts: BikePart[];
}

export type StoreConfig =
  | ConfigurableStore
  | (StoreIdentity & {
      /** Vitrine com ficha do modelo e contato direto. */
      catalog: CatalogContact;
      models: CatalogBike[];
      parts: [];
    });
