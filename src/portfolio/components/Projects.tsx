import type { CSSProperties } from "react";
import { projects, type Project } from "../data/portfolio.ts";
import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";
import { SectionHeading } from "./SectionHeading.tsx";

const CARD_DELAY_MS = 180;

function BrowserCodeIcon() {
  return (
    <svg
      className="project-link-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01M10 12l-3 2.5 3 2.5M14 12l3 2.5-3 2.5" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();
  const style = { "--reveal-delay": `${index * CARD_DELAY_MS}ms` } as CSSProperties;

  return (
    <article
      ref={ref}
      className={cx("projetos-card", revealClassName)}
      style={style}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        className="projetos-imagem"
        loading="lazy"
      />
      <div className="caixa-textos-projetos">
        <span className="project-index">{project.category}</span>
        <h3 className="title-project">{project.title}</h3>
        <p className="info-project">{project.description}</p>
        <div
          className="project-links"
          role="group"
          aria-label={`Links do projeto ${project.title}`}
        >
          <a
            className="project-link project-link-primary"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver projeto
            <BrowserCodeIcon />
          </a>
          <a
            className="project-link project-link-secondary"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Repositório
            <span
              className="project-link-icon project-link-icon-github"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projetos"
      className="section projetos"
      aria-labelledby="projetos-title"
    >
      <SectionHeading
        id="projetos-title"
        eyebrow="Aprendizado colocado em prática"
        title="Projetos em destaque"
        intro="Uma seleção de experiências que venho construindo."
      />
      <div className="projetos-box">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
