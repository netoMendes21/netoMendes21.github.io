import { useLayoutEffect, useRef, useState } from "react";
import type { CatalogBike, StoreInformation } from "../types.ts";
import { whatsappPriceLink } from "../engine/whatsapp.ts";
import { IconInstagram, IconWhatsApp } from "./Icons.tsx";

const GREETING_CONTROLS = [
  ".site-nav :is(a, button)",
  ".lineup-controls button",
  ".bike-gallery-filters button",
  ".catalog-details:not([inert]) :is(a, button)",
  ".store-whatsapp-float",
].join(", ");

const GREETING_TEXT = [
  ".lineup-title",
  ".bike-gallery :is(h2, .bike-gallery-model, .bike-gallery-category)",
  ".catalog-details:not([inert]) :is(h2, p, dt, dd)",
  ".store-footer :is(h2, address, p)",
].join(", ");

function overlaps(first: DOMRect, second: DOMRect) {
  return (
    second.width > 0 &&
    second.height > 0 &&
    first.left < second.right &&
    first.right > second.left &&
    first.top < second.bottom &&
    first.bottom > second.top
  );
}

function clipTo(rect: DOMRect, boundary: DOMRect) {
  const left = Math.max(rect.left, boundary.left);
  const top = Math.max(rect.top, boundary.top);
  return new DOMRect(
    left,
    top,
    Math.max(0, Math.min(rect.right, boundary.right) - left),
    Math.max(0, Math.min(rect.bottom, boundary.bottom) - top),
  );
}

function StoreGreeting({ avatar, message }: NonNullable<StoreInformation["greeting"]>) {
  const greetingRef = useRef<HTMLParagraphElement>(null);
  const [obstructed, setObstructed] = useState(false);

  useLayoutEffect(() => {
    const greeting = greetingRef.current;
    const store = greeting?.closest(".loja");
    if (!greeting || !store) return;

    const range = document.createRange();
    let frame = 0;
    const measure = () => {
      frame = 0;
      const parts = Array.from(greeting.children, (child) => child.getBoundingClientRect());
      const sheet = store.querySelector(".catalog-details:not([inert]) .catalog-sheet");
      const sheetBounds = sheet?.getBoundingClientRect();
      const visibleBounds = (item: Element, rect: DOMRect) =>
        sheetBounds && sheet?.contains(item) ? clipTo(rect, sheetBounds) : rect;
      const controls = Array.from(store.querySelectorAll(GREETING_CONTROLS), (item) =>
        visibleBounds(item, item.getBoundingClientRect()),
      );
      const text = Array.from(store.querySelectorAll(GREETING_TEXT)).flatMap((item) => {
        range.selectNodeContents(item);
        return Array.from(range.getClientRects(), (line) => visibleBounds(item, line));
      });
      const obstacles = [...controls, ...text];
      setObstructed(
        parts.some(
          (part) => part.top < 0 || obstacles.some((obstacle) => overlaps(part, obstacle)),
        ),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(store);
    observer.observe(greeting);
    const controls = store.querySelector(".lineup-controls");
    if (controls) observer.observe(controls);
    const cards = store.querySelector(".bike-gallery-grid");
    const contentObserver = new MutationObserver(schedule);
    if (cards) contentObserver.observe(cards, { childList: true });
    const stage = store.querySelector(".stage");
    if (stage)
      contentObserver.observe(stage, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["inert"],
      });
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      contentObserver.disconnect();
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <p className="store-greeting" ref={greetingRef} data-obstructed={obstructed || undefined}>
      <span>{message}</span>
      <img src={avatar} alt="" width={224} height={336} />
    </p>
  );
}

export function StoreFooter({
  information,
  hideUnconfirmedHours,
  priceModel,
  promotionMoney,
}: {
  information: StoreInformation;
  hideUnconfirmedHours?: boolean;
  priceModel?: CatalogBike;
  promotionMoney?: Intl.NumberFormat;
}) {
  const {
    greeting,
    street,
    city,
    postalCode,
    mapsUrl,
    openingHours,
    email,
    instagram,
    phone,
    whatsappNumber,
    whatsappUrl,
    physicalStoreWhatsapp,
    whatsappIconOnly,
  } = information;
  const hours = openingHours?.trim();
  const hasConfirmedHours = Boolean(hours && hours.toLocaleLowerCase("pt-BR") !== "a confirmar");
  const floatingWhatsAppUrl =
    whatsappUrl && priceModel
      ? whatsappPriceLink(whatsappUrl, priceModel, promotionMoney)
      : whatsappUrl;
  const priceAction = promotionMoney && priceModel?.offer ? "Consultar oferta" : "Consultar preço";
  const whatsAppLabel = priceModel
    ? `${priceAction} de ${priceModel.brand} ${priceModel.name} no WhatsApp`
    : whatsappIconOnly
      ? "Contato pelo WhatsApp"
      : "Tire suas dúvidas pelo WhatsApp";
  const locality = [city, postalCode && `CEP ${postalCode}`].filter(Boolean).join(" · ");
  const address = (
    <>
      {street}
      {street && locality && <br />}
      {locality}
    </>
  );
  const whatsappContent = (
    <>
      {!whatsappIconOnly && (
        <span className="store-whatsapp-label">
          {promotionMoney && priceModel ? priceAction : "Tire suas dúvidas"}
          {!whatsappUrl && <small>WhatsApp a confirmar</small>}
        </span>
      )}
      <span className="store-whatsapp-icon">
        <IconWhatsApp />
      </span>
    </>
  );

  return (
    <>
      <footer className="store-footer" id="contato">
        {(street || city) && (
          <div>
            <h2>{street ? "Endereço" : "Onde estamos"}</h2>
            <address>
              {mapsUrl ? (
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  {address}
                </a>
              ) : (
                address
              )}
            </address>
          </div>
        )}
        {(!hideUnconfirmedHours || hasConfirmedHours) && (
          <div>
            <h2>Horários de atendimento</h2>
            <p className="store-opening-hours">{hours || "A confirmar"}</p>
          </div>
        )}
        {(whatsappUrl || email || phone || instagram) && (
          <div className="store-footer-contact">
            <h2>Contato</h2>
            {whatsappUrl && (
              <p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {whatsappNumber ? `WhatsApp: ${whatsappNumber}` : "WhatsApp"}
                </a>
              </p>
            )}
            {physicalStoreWhatsapp && (
              <p>
                <a href={physicalStoreWhatsapp.url} target="_blank" rel="noopener noreferrer">
                  Loja física: {physicalStoreWhatsapp.number}
                </a>
              </p>
            )}
            {phone && (
              <p>
                <a href={`tel:+55${phone.replace(/\D/g, "")}`}>Telefone: {phone}</a>
              </p>
            )}
            {email && (
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            )}
            {instagram && (
              <p>
                <a href={instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram: {instagram.handle}
                </a>
              </p>
            )}
          </div>
        )}
      </footer>
      {greeting && <StoreGreeting {...greeting} />}
      {floatingWhatsAppUrl ? (
        <a
          className="store-whatsapp-float"
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsAppLabel}
        >
          {whatsappContent}
        </a>
      ) : instagram ? (
        <a
          className="store-whatsapp-float"
          data-channel="instagram"
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Fale com a loja no Instagram, ${instagram.handle}`}
        >
          <span className="store-whatsapp-label">Fale no Instagram</span>
          <span className="store-whatsapp-icon">
            <IconInstagram />
          </span>
        </a>
      ) : (
        <div className="store-whatsapp-float">{whatsappContent}</div>
      )}
    </>
  );
}
