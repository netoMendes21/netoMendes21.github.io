import type { CatalogContact, CatalogSections } from "../types.ts";
import { whatsappMessage } from "../engine/whatsapp.ts";
import { Drivetrain } from "./Drivetrain.tsx";
import { IconRight, IconWhatsApp } from "./Icons.tsx";
import { PartnerCatalog } from "./PartnerCatalog.tsx";
import "./store-catalog-sections.css";

interface StoreCatalogSectionsProps {
  sections: CatalogSections;
  contact: CatalogContact;
  money: Intl.NumberFormat;
  reduced: boolean;
}

interface CatalogActionProps {
  contact: CatalogContact;
  /** Mensagem que chega pronta no WhatsApp. */
  message: string;
  /** Descrição para leitores de tela. */
  description: string;
  children: string;
}

/** Abre a conversa no WhatsApp ou, sem número cadastrado, o contato principal da loja. */
function CatalogAction({ contact, message, description, children }: CatalogActionProps) {
  const whatsapp = contact.information?.whatsappUrl;

  return (
    <a
      className="store-catalog-action"
      href={whatsapp ? whatsappMessage(whatsapp, message) : contact.url}
      aria-label={whatsapp ? `${description} pelo WhatsApp` : description}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      {whatsapp ? <IconWhatsApp /> : <IconRight />}
    </a>
  );
}

export function StoreCatalogSections({
  sections,
  contact,
  money,
  reduced,
}: StoreCatalogSectionsProps) {
  return (
    <>
      <section className="store-catalog-section" id="produtos" aria-labelledby="products-title">
        <header className="store-catalog-heading">
          <h2 id="products-title" data-reveal="heading">
            Produtos <em>e acessórios</em>
          </h2>
          <p>
            Peças e acessórios para personalizar a bike, pedalar com conforto e cuidar dos pneus.
          </p>
        </header>

        <ul className="store-product-grid" role="list">
          {sections.products.map((product) => (
            <li key={product.id}>
              <article className="store-product-card">
                <div className="store-product-photo" data-reveal="product">
                  <img
                    src={product.image}
                    alt=""
                    width={720}
                    height={480}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="store-product-information">
                  <p className="store-catalog-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="store-catalog-description">{product.description}</p>
                  <p className="store-product-price">{money.format(product.price)}</p>
                  <CatalogAction
                    contact={contact}
                    message={`Oi! Tenho interesse no produto ${product.name} que vi no catálogo. Gostaria de confirmar o preço e a disponibilidade.`}
                    description={`Consultar ${product.name}`}
                  >
                    Consultar produto
                  </CatalogAction>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {sections.partner && (
          <PartnerCatalog partner={sections.partner} contact={contact} reduced={reduced} />
        )}
      </section>

      <section
        className="store-catalog-section store-services-section"
        id="servicos"
        aria-labelledby="services-title"
      >
        <header className="store-catalog-heading store-services-heading">
          <div className="store-services-heading-text">
            <h2 id="services-title" data-reveal="heading">
              Serviços <em>da oficina</em>
            </h2>
            <p>Cuide da sua bicicleta com manutenção e atendimento da loja.</p>
          </div>
          <Drivetrain reduced={reduced} />
        </header>

        <div className="store-services-layout">
          <div className="store-workshop-feature" data-reveal="workshop">
            <img
              src={sections.workshopImage}
              alt="Mecânico trabalhando na transmissão de uma bicicleta em uma oficina"
              width={900}
              height={600}
              loading="lazy"
              decoding="async"
            />
            <div className="store-workshop-caption">
              <h3>Cuide da sua bike</h3>
              <p>Consulte a oficina sobre a manutenção que sua bicicleta precisa.</p>
            </div>
          </div>
          <ul className="store-services-grid" role="list">
            {sections.services.map((service) => (
              <li key={service.id}>
                <article className="store-service-card">
                  <h3>{service.name}</h3>
                  <p className="store-catalog-description">{service.description}</p>
                  <CatalogAction
                    contact={contact}
                    message={`Oi! Gostaria de obter informações e um orçamento para o serviço de ${service.name}.`}
                    description={`Solicitar orçamento: ${service.name}`}
                  >
                    Solicitar orçamento
                  </CatalogAction>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
