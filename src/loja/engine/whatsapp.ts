import type { CatalogBike } from "../types.ts";

/** Link do WhatsApp a partir do número com DDD, no formato em que a loja o divulga. */
export const whatsappUrl = (number: string) => `https://wa.me/55${number.replace(/\D/g, "")}`;

export function whatsappMessage(url: string, message: string): string {
  const link = new URL(url);
  link.searchParams.set("text", message);
  return link.href;
}

export function whatsappPriceLink(
  url: string,
  model: Pick<CatalogBike, "brand" | "name" | "offer" | "color">,
  promotionMoney?: Intl.NumberFormat,
): string {
  const name = `${model.brand} ${model.name}${model.color ? `, na cor ${model.color}` : ""}`;
  if (!promotionMoney) return whatsappMessage(url, `Oi! Quero saber o preço da ${name}.`);

  const price = model.offer
    ? `Vi o valor promocional de ${promotionMoney.format(model.offer.salePrice)} na vitrine e gostaria de confirmar esse preço e a disponibilidade.`
    : "Vi que ela está sem valor promocional na vitrine. Qual é o preço atual e a disponibilidade?";

  return whatsappMessage(url, `Oi! Tenho interesse na bicicleta ${name}. ${price}`);
}
