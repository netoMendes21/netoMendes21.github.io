// Adaptado do componente "Portrait Peel Cards", do Framer:
// https://framer.com/m/PortraitPeelCards-7rD6fa.js@wgDk0G2EKCT09DBrFrb9
import { useRef, useState, type CSSProperties } from "react";
import type { Project } from "../data/portfolio.ts";
import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";

const CARD_DELAY_MS = 140;
const CARDS_PER_ROW = 3;
/** Card que já aparece aberto, para mostrar que os outros também se abrem. */
const DEFAULT_OPEN = 1;

function ArrowIcon() {
  return (
    <svg className="peel-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6.5-6.5L19 12l-6.5 6.5" />
    </svg>
  );
}

interface PeelCardProps {
  project: Project;
  index: number;
  isOpen: boolean;
  onOpen: () => void;
  onLeave: () => void;
}

function PeelCard({ project, index, isOpen, onOpen, onLeave }: PeelCardProps) {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { title, category, description, image, colors, liveUrl, repoUrl } = project;
  const number = String(index + 1).padStart(2, "0");
  const style = {
    "--back": colors.back,
    "--ink": colors.ink,
    "--reveal-delay": `${(index % CARDS_PER_ROW) * CARD_DELAY_MS}ms`,
  } as CSSProperties;

  return (
    <article
      ref={ref}
      className={cx("peel-card", revealClassName)}
      data-open={isOpen}
      style={style}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onOpen();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") onLeave();
      }}
    >
      <div className="peel-side peel-back" inert={!isOpen}>
        <p className="peel-label">
          <span>{category}</span>
          <span aria-hidden="true">{number}</span>
        </p>
        <h3 className="peel-title">{title}</h3>
        <p className="peel-description">{description}</p>
        <div className="peel-links">
          <a
            ref={linkRef}
            className="peel-link peel-link-main"
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver projeto ${title}`}
          >
            Ver projeto
            <ArrowIcon />
          </a>
          {repoUrl && (
            <a
              className="peel-link peel-link-repo"
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Repositório de ${title}`}
            >
              Repositório
            </a>
          )}
        </div>
      </div>
      <button
        type="button"
        className="peel-side peel-front"
        aria-label={`Conhecer ${title}`}
        inert={isOpen}
        onClick={(event) => {
          onOpen();
          // Pelo teclado (detail 0), o foco segue para o link que acabou de aparecer.
          if (event.detail === 0) requestAnimationFrame(() => linkRef.current?.focus());
        }}
      >
        <img src={image} alt="" width={840} height={1077} loading="lazy" draggable={false} />
        <span className="peel-label">
          <span>
            {number} / {category}
          </span>
          <span className="peel-badge">
            <ArrowIcon />
          </span>
        </span>
        <span className="peel-title">{title}</span>
        <span className="peel-hint">
          Conhecer o projeto <ArrowIcon />
        </span>
      </button>
    </article>
  );
}

export function PeelCards({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(DEFAULT_OPEN);

  return (
    <div
      className="peel-cards"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(-1);
      }}
    >
      {projects.map((project, index) => (
        <PeelCard
          key={project.title}
          project={project}
          index={index}
          isOpen={index === open}
          onOpen={() => setOpen(index)}
          onLeave={() => setOpen(DEFAULT_OPEN)}
        />
      ))}
    </div>
  );
}
