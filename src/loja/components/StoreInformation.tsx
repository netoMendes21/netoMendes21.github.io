import type { StoreInformation } from "../types.ts";
import { IconWhatsApp } from "./Icons.tsx";

export function StoreFooter({ information }: { information: StoreInformation }) {
  return (
    <>
      <footer className="multbike-footer">
        <div>
          <h2>Endereço</h2>
          <address>
            <a href={information.mapsUrl} target="_blank" rel="noopener noreferrer">
              {information.street}<br />
              {information.city} · CEP {information.postalCode}
            </a>
          </address>
        </div>
        <div>
          <h2>Horários de atendimento</h2>
          <p className="multbike-opening-hours">{information.openingHours}</p>
        </div>
      </footer>
      <a className="multbike-whatsapp-float" href={information.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Tire suas dúvidas pelo WhatsApp">
        <span className="multbike-whatsapp-label">Tire suas dúvidas</span>
        <span className="multbike-whatsapp-icon"><IconWhatsApp /></span>
      </a>
    </>
  );
}
