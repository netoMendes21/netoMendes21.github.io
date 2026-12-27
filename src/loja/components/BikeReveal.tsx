import { useEffect, useRef } from "react";

const FONT_SIZE = 12;
const CELL_WIDTH = 10;
const CELL_HEIGHT = 14;
const GLYPHS = ["·", ".", "-", "~", "=", "+", "x", "*", "o"];

export function BikeReveal({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;

    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !surface || !context) return;

    const card = surface.closest("button");
    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let current = new Float32Array(0);
    let previous = new Float32Array(0);
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const resize = () => {
      const nextWidth = surface.clientWidth;
      const nextHeight = surface.clientHeight;
      if (width === nextWidth && height === nextHeight) return;

      width = nextWidth;
      height = nextHeight;
      columns = Math.ceil(width / CELL_WIDTH) + 2;
      rows = Math.ceil(height / CELL_HEIGHT) + 2;
      current = new Float32Array(columns * rows);
      previous = new Float32Array(columns * rows);

      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.font = `${FONT_SIZE}px monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      pointer = null;
    };

    const draw = () => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      let waveVisible = false;

      for (let row = 1; row < rows - 1; row++) {
        for (let column = 1; column < columns - 1; column++) {
          const cell = row * columns + column;
          const neighbours =
            current[cell - 1] +
            current[cell + 1] +
            current[cell - columns] +
            current[cell + columns];
          const wave = (neighbours * 0.48 - previous[cell]) * 0.945;
          previous[cell] = wave;

          const strength = Math.abs(wave);
          if (strength < 0.025) continue;

          waveVisible = true;
          const glyph = GLYPHS[Math.min(Math.floor(strength * 3), GLYPHS.length - 1)];
          context.globalAlpha = Math.min(0.62, strength * 0.62);
          context.fillText(glyph, (column - 0.5) * CELL_WIDTH, (row - 0.5) * CELL_HEIGHT);
        }
      }

      [current, previous] = [previous, current];
      if (waveVisible) frame = requestAnimationFrame(draw);
    };

    const ripple = (x: number, y: number, radius: number, power: number) => {
      const originX = Math.floor(x / CELL_WIDTH) + 1;
      const originY = Math.floor(y / CELL_HEIGHT) + 1;

      for (
        let row = Math.max(1, originY - radius);
        row <= Math.min(rows - 2, originY + radius);
        row++
      ) {
        for (
          let column = Math.max(1, originX - radius);
          column <= Math.min(columns - 2, originX + radius);
          column++
        ) {
          const distance = Math.hypot(column - originX, row - originY);
          if (distance < radius) current[row * columns + column] += power * (1 - distance / radius);
        }
      }

      if (!frame) {
        context.fillStyle = getComputedStyle(canvas).color;
        frame = requestAnimationFrame(draw);
      }
    };

    const localPoint = (event: PointerEvent) => {
      const rect = surface.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) * width) / rect.width,
        y: ((event.clientY - rect.top) * height) / rect.height,
      };
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !width || !height) return;

      const next = localPoint(event);
      const distance = pointer ? Math.hypot(next.x - pointer.x, next.y - pointer.y) : 6;
      pointer = next;
      if (distance > 2) ripple(next.x, next.y, 2, Math.min(distance * 0.15, 2.8));
    };

    const press = (event: PointerEvent) => {
      if (!width || !height) return;

      const point = localPoint(event);
      ripple(point.x, point.y, 4, 3.8);
    };

    const leave = () => {
      pointer = null;
    };
    const focus = () => {
      if (width && height) ripple(width / 2, height * 0.7, 4, 2.8);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    resize();
    surface.addEventListener("pointermove", move, { passive: true });
    surface.addEventListener("pointerdown", press, { passive: true });
    surface.addEventListener("pointerleave", leave);
    card?.addEventListener("focus", focus);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerdown", press);
      surface.removeEventListener("pointerleave", leave);
      card?.removeEventListener("focus", focus);
    };
  }, [reduced]);

  return <canvas className="bike-reveal" ref={canvasRef} aria-hidden="true" />;
}
