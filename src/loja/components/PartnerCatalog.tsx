import { useState } from "react";
import type { CatalogContact, CatalogPartner } from "../types.ts";
import { whatsappMessage } from "../engine/whatsapp.ts";
import { FilterTabs } from "./FilterTabs.tsx";
import { IconRight, IconWhatsApp } from "./Icons.tsx";
import "./partner-catalog.css";

interface PartnerCatalogProps {
  partner: CatalogPartner;
  contact: CatalogContact;
  reduced: boolean;
}

/** Produtos da distribuidora parceira, uma categoria por vez. */
export function PartnerCatalog({ partner, contact, reduced }: PartnerCatalogProps) {
  const [groupName, setGroupName] = useState(partner.groups[0].name);
  const group = partner.groups.find(({ name }) => name === groupName) ?? partner.groups[0];
  const whatsapp = contact.information?.whatsappUrl;

  return (
    <section className="partner-catalog" aria-labelledby="partner-title">
      <header className="partner-heading">
        <div>
          <h3 id="partner-title">
            {partner.heading} <em>{partner.emphasis}</em>
          </h3>
          <p>{partner.description}</p>
        </div>
        <p className="partner-seal">
          <span>{partner.label}</span>
          <img src={partner.logo} alt={partner.name} width={320} height={253} loading="lazy" />
        </p>
      </header>

      <FilterTabs
        id="partner-group"
        label="Filtrar por categoria"
        options={partner.groups.map(({ name }) => name)}
        value={group.name}
        onChange={setGroupName}
        reduced={reduced}
      />
      <p className="sr-only" role="status">
        {group.products.length} produtos em {group.name}
      </p>

      <ul className="partner-grid" role="list" key={group.name}>
        {group.products.map(({ id, brand, name, detail, image }) => (
          <li key={id}>
            <a
              className="partner-card"
              href={
                whatsapp
                  ? whatsappMessage(
                      whatsapp,
                      `Oi! Tenho interesse no produto ${name} (${brand}, ${detail}), código ${partner.name} ${id}. Gostaria de consultar o preço e a disponibilidade.`,
                    )
                  : contact.url
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="partner-photo">
                <img src={image} alt="" width={250} height={250} loading="lazy" decoding="async" />
              </span>
              <span className="partner-brand">{brand}</span>
              <strong>{name}</strong>
              <span className="partner-detail">{detail}</span>
              <span className="partner-action">
                Consultar {whatsapp ? <IconWhatsApp /> : <IconRight />}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
