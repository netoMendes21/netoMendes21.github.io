import { projects } from "../data/portfolio.ts";
import { FlipGallery } from "./FlipGallery.tsx";
import { SectionHeading } from "./SectionHeading.tsx";

export function Projects() {
  return (
    <section id="projetos" className="section projetos" aria-labelledby="projetos-title">
      <SectionHeading
        id="projetos-title"
        eyebrow="Aprendizado colocado em prática"
        title="Projetos em destaque"
        intro="Uma seleção de experiências que venho construindo."
      />
      <FlipGallery projects={projects} />
    </section>
  );
}
