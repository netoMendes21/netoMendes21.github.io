import type { StoreInformation } from "../types.ts";
import { IconWhatsApp } from "./Icons.tsx";

export function StoreFooter({ information }: { information: StoreInformation }) {
  const { street, city, postalCode, mapsUrl, openingHours, email, phone, whatsappNumber, whatsappUrl } = information;
  const locality = [city, postalCode && `CEP ${postalCode}`].filter(Boolean).join(" · ");
  const address = (
    <>
      {street}
      {locality && <><br />{locality}</>}
    </>
  );
  const whatsappContent = (
    <>
      <span className="store-whatsapp-label">
        Tire suas dúvidas
        {!whatsappUrl && <small>WhatsApp a confirmar</small>}
      </span>
      <span className="store-whatsapp-icon"><IconWhatsApp /></span>
    </>
  );

  return (
    <>
      <footer className="store-footer">
        <div>
          <h2>Endereço</h2>
          {street ? (
            <address>
              {mapsUrl ? <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{address}</a> : address}
            </address>
          ) : <p>A confirmar</p>}
        </div>
        <div>
          <h2>Horários de atendimento</h2>
          <p className="store-opening-hours">{openingHours ?? "A confirmar"}</p>
        </div>
        {(whatsappUrl || email || phone) && (
          <div className="store-footer-contact">
            <h2>Contato</h2>
            {whatsappUrl && (
              <p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {whatsappNumber ? `WhatsApp: ${whatsappNumber}` : "WhatsApp"}
                </a>
              </p>
            )}
            {phone && <p><a href={`tel:+55${phone.replace(/\D/g, "")}`}>Telefone: {phone}</a></p>}
            {email && <p><a href={`mailto:${email}`}>{email}</a></p>}
          </div>
        )}
      </footer>
      {whatsappUrl ? (
        <a className="store-whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Tire suas dúvidas pelo WhatsApp">
          {whatsappContent}
        </a>
      ) : <div className="store-whatsapp-float">{whatsappContent}</div>}
    </>
  );
}
