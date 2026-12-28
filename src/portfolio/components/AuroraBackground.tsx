import { useEffect, useRef, useState } from "react";
import { startAurora, type AuroraColors } from "../aurora/renderer.ts";
import type { Theme } from "../hooks/useTheme.ts";

/** `background` acompanha o `--bg` de cada tema em `base.css`. */
const COLORS: Record<Theme, AuroraColors> = {
  dark: { background: "#0b1020", color1: "#2fd3f2", color2: "#7b61ff" },
  light: { background: "#e5e6ee", color1: "#2fd3f2", color2: "#7b61ff" },
};

/** Brilho do fundo depois da abertura, para os textos longos continuarem legíveis. */
const CONTENT_OPACITY = 0.18;

export function AuroraBackground({ theme }: { theme: Theme }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const auroraRef = useRef<ReturnType<typeof startAurora>>(null);
  const [contextId, setContextId] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const aurora = startAurora(canvas, COLORS.dark);
    auroraRef.current = aurora;
    setHasFailed(!aurora);

    const handleLost = (event: Event) => {
      event.preventDefault();
      aurora?.stop();
      auroraRef.current = null;
    };
    const handleRestored = () => setContextId((id) => id + 1);
    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
      auroraRef.current?.stop();
      auroraRef.current = null;
    };
  }, [contextId]);

  useEffect(() => {
    auroraRef.current?.setColors(COLORS[theme]);
  }, [theme, contextId]);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      rootRef.current?.style.setProperty("opacity", String(1 - progress * (1 - CONTENT_OPACITY)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="aurora" aria-hidden="true">
      <canvas ref={canvasRef} hidden={hasFailed} />
    </div>
  );
}
