// Adaptado do componente "Hyperiux Flip Card", do Framer:
// https://framer.com/m/HyperiuxFlipCard-HlLjYO.js@4B0jCMlPlTgvvt7PNUXH
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "../data/portfolio.ts";

/** Parte da galeria que precisa estar na tela para a pilha se abrir e o vídeo tocar. */
const VISIBLE_THRESHOLD = 0.35;
/** Espera a foto terminar de crescer antes de o vídeo começar. Acompanha `--move` em flip.css. */
const VIDEO_DELAY_MS = 750;

/** Quem pede menos movimento ou economia de dados começa com o vídeo parado. */
const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

const twoDigits = (value: number) => String(value).padStart(2, "0");

function ArrowIcon() {
  return (
    <svg className="flip-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6.5-6.5L19 12l-6.5 6.5" />
    </svg>
  );
}

/** Vídeo do projeto em uso, por cima da capa. Só é baixado quando o projeto é selecionado. */
function ProjectVideo({ src, isPlaying }: { src: string; isPlaying: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;
    // Se o navegador não deixar tocar sozinho, a capa continua no lugar.
    const delay = video.currentTime > 0 ? 0 : VIDEO_DELAY_MS;
    const timer = window.setTimeout(() => video.play().catch(() => {}), delay);
    return () => {
      window.clearTimeout(timer);
      video.pause();
    };
  }, [isPlaying]);

  return (
    <video
      ref={videoRef}
      className="flip-video"
      src={src}
      data-started={hasStarted}
      muted
      loop
      playsInline
      preload="auto"
      onPlaying={() => setHasStarted(true)}
    />
  );
}

export function FlipGallery({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(prefersStill);
  /** Fica falso até o primeiro play de quem começa parado, para não baixar vídeo à toa. */
  const [hasVideo, setHasVideo] = useState(!isPaused);
  /** Índices dos projetos por posição: o primeiro é a foto grande, os outros são as miniaturas. */
  const [order, setOrder] = useState(() => projects.map((_, index) => index));
  const selected = order[0];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setIsOpen(true);
      },
      { threshold: VISIBLE_THRESHOLD },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const togglePause = () => {
    setHasVideo(true);
    setIsPaused(!isPaused);
  };

  /** A miniatura escolhida e a foto grande trocam de lugar. */
  const select = (index: number) => {
    setIsOpen(true);
    setOrder((current) =>
      current.map((item) => (item === index ? current[0] : item === current[0] ? index : item)),
    );
  };

  return (
    <div className="flip">
      <div className="flip-layout" data-open={isOpen}>
        <div ref={stageRef} className="flip-stage">
          {projects.map(({ title, image, video }, index) => {
            const slot = order.indexOf(index);
            return (
              <button
                key={title}
                type="button"
                className="flip-card"
                data-hero={slot === 0}
                style={{ "--slot": slot, zIndex: projects.length - slot } as CSSProperties}
                aria-label={`Mostrar ${title}`}
                aria-current={slot === 0 ? "true" : undefined}
                tabIndex={slot === 0 ? -1 : 0}
                onClick={() => select(index)}
              >
                <img src={image} alt="" width={840} height={1077} draggable={false} />
                {slot === 0 && isOpen && hasVideo && (
                  <ProjectVideo src={video} isPlaying={isVisible && !isPaused} />
                )}
              </button>
            );
          })}
          {/* Atalho para o mouse e o toque; o link acessível é o "Ver projeto" do texto. */}
          <a
            key={selected}
            className="flip-open"
            href={projects[selected].liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
          >
            <ArrowIcon />
          </a>
          <button
            type="button"
            className="flip-pause"
            aria-label={isPaused ? "Reproduzir o vídeo do projeto" : "Pausar o vídeo do projeto"}
            onClick={togglePause}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={isPaused ? "M8 5.5v13l11-6.5z" : "M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"} />
            </svg>
          </button>
        </div>
        <div className="flip-copies">
          {projects.map(({ title, category, description, liveUrl, repoUrl }, index) => (
            <article key={title} className="flip-copy" data-active={isOpen && index === selected}>
              <p className="flip-count">
                <strong>{twoDigits(index + 1)}</strong> / {twoDigits(projects.length)}
              </p>
              <h3 className="flip-title">{title}</h3>
              <p className="flip-category">{category}</p>
              <p className="flip-description">{description}</p>
              <div className="flip-links">
                <a
                  className="button button-primary"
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
                    className="button button-secondary"
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Repositório de ${title}`}
                  >
                    Repositório
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
