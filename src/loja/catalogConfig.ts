import type { CatalogBikeColor, CatalogCopy, StoreInformation } from "./types.ts";
import { whatsappUrl } from "./engine/whatsapp.ts";

/**
 * Peças prontas para o `config.ts` das lojas em catálogo: o que é igual em
 * todas fica aqui, e cada loja escreve só o que é dela.
 */

interface StoreAddress {
  street: string;
  city: string;
  postalCode?: string;
}

/** Endereço do rodapé com o link do mapa. `mapQuery` troca o texto buscado no Google Maps. */
export function storeAddress(address: StoreAddress, mapQuery?: string): Partial<StoreInformation> {
  const { street, city, postalCode } = address;
  const query =
    mapQuery ??
    [street.replace(" · ", ", "), city, postalCode && `CEP ${postalCode}`]
      .filter(Boolean)
      .join(", ");
  return {
    ...address,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  };
}

/** Número do WhatsApp com DDD, como a loja o divulga (ex.: "(22) 99999-9999"). */
export function storeWhatsapp(whatsappNumber: string): Partial<StoreInformation> {
  return { whatsappNumber, whatsappUrl: whatsappUrl(whatsappNumber) };
}

/** Rótulos padrão do catálogo mais o texto do "Sobre". */
export function catalogCopy(aboutTitle: string, aboutText: string): CatalogCopy {
  return {
    navBikes: "Bikes",
    navParts: "Ficha técnica",
    navAbout: "Sobre",
    price: "Preço",
    back: "Voltar",
    aboutTitle,
    aboutText,
  };
}

/** Cores de um modelo. A primeira da lista é a que o representa na vitrine. */
export function colorOptions(colors: readonly CatalogBikeColor[]) {
  const [{ image, name }] = colors;
  return { image, color: name, colors };
}
