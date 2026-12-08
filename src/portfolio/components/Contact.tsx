import { contactLinks } from "../data/portfolio.ts";
import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";

export function Contact() {
  const { ref, revealClassName } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contato" className="section contato" aria-labelledby="contato-title">
      <div ref={ref} className={cx("contact-panel", revealClassName)}>
        <p className="eyebrow">Vamos conversar?</p>
        <h2 id="contato-title">Estou aberto a novas oportunidades.</h2>
        <p>
          Se você quer trocar uma ideia sobre tecnologia, projetos ou uma
          oportunidade na área, será um prazer conversar.
        </p>
        <div className="contact-links">
          {contactLinks.map(({ icon, href, label, title, external }) => (
            <a
              key={icon}
              className="social-link"
              href={href}
              aria-label={label}
              title={title}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <span className={`social-icon social-icon-${icon}`} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
