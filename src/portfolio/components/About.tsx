import type { ReactNode } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";
import { SectionHeading } from "./SectionHeading.tsx";

const paragraphs = [
  "Sou José Luiz, estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor em transição de carreira. Minha curiosidade por tecnologia começou cedo e ganhou força quando encontrei na programação uma forma de criar soluções e aprender continuamente.",
  "Tenho formação técnica em Automação Industrial e também estudei desenvolvimento de software na Trybe. Ao longo dessa jornada, construí mais de 20 projetos e venho praticando desenvolvimento mobile e web com JavaScript, TypeScript, React, Node.js, Kotlin, Android, MySQL e Docker. Gosto de desafios que me permitem evoluir e contribuir com produtos que fazem sentido para as pessoas.",
];

function RevealParagraph({ children }: { children: ReactNode }) {
  const { ref, revealClassName } = useScrollReveal<HTMLParagraphElement>();
  return (
    <p ref={ref} className={cx(revealClassName)}>
      {children}
    </p>
  );
}

export function About() {
  return (
    <section id="sobre" className="section sobre" aria-labelledby="sobre-title">
      <SectionHeading id="sobre-title" title="Sobre mim" />
      <div className="sobre-layout">
        <div className="sobre-copy">
          {paragraphs.map((text) => (
            <RevealParagraph key={text}>{text}</RevealParagraph>
          ))}
        </div>
      </div>
    </section>
  );
}
