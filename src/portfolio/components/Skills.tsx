import { skills } from "../data/portfolio.ts";
import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";
import { SectionHeading } from "./SectionHeading.tsx";

function SkillsSet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="skills-set" aria-hidden={duplicate || undefined}>
      {skills.map(({ name, icon }) => (
        <div className="skill-icon" title={name} key={name}>
          <img src={icon} alt={duplicate ? "" : name} />
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  const { ref, revealClassName } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section skills-section" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Tecnologias em prática"
        title="Tenho estudado e praticado"
      />
      <div
        ref={ref}
        className={cx("skills-window", revealClassName)}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Tecnologias que estudo e pratico"
      >
        <div className="skills-track is-ready">
          <SkillsSet />
          {/* A segunda sequência mantém a animação contínua; fica oculta para leitores de tela. */}
          <SkillsSet duplicate />
        </div>
      </div>
    </section>
  );
}
