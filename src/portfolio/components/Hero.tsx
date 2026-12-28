import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";
import neto from "../assets/images/neto.webp";
import netoIlustracao from "../assets/images/neto-ilustracao.webp";

export function Hero() {
  const content = useScrollReveal<HTMLDivElement>();
  const portrait = useScrollReveal<HTMLDivElement>();

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div ref={content.ref} className={cx("hero-content", content.revealClassName)}>
        <p className="eyebrow">Olá, eu sou</p>
        <h1 id="hero-title">
          Neto <span>Mendes</span>
        </h1>
        <p className="hero-role">Desenvolvedor Web Full Stack</p>
        <p className="hero-intro">
          Transformo curiosidade e aprendizado em experiências digitais úteis, acessíveis e bem
          construídas.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">
            Ver projetos
          </a>
          <a className="button button-secondary" href="#sobre">
            Conhecer minha história
          </a>
        </div>
      </div>
      <div ref={portrait.ref} className={cx("hero-portrait-wrap", portrait.revealClassName)}>
        <div className="portrait-glow" aria-hidden="true" />
        <img src={neto} alt="José Luiz Neto" className="foto-perfil" width={550} height={550} />
        <img
          src={netoIlustracao}
          alt=""
          className="foto-perfil foto-perfil-ilustracao"
          width={800}
          height={800}
        />
      </div>
    </section>
  );
}
