// Adaptado do componente "Liquid Pill Navbar", de Matthias Ölschlegel, no Framer:
// https://framer.com/m/LiquidPillNavbar-LGzYoX.js@Ntd62P7sMZjxGkz4LSTf
import { useLayoutEffect, useRef } from "react";

interface Spring {
  x: number;
  v: number;
}

/** Rapidez (rad/s) e amortecimento: a frente da gota corre, e a traseira vem atrás. */
const HEAD = { speed: 19, damping: 0.76 };
const TAIL = { speed: 11, damping: 0.88 };
const NECK = { speed: 24, damping: 0.34 };
/** Quanto a gota afina no meio ao esticar, em partes da altura. */
const MAX_NECK = 0.3;
const STEP = 1 / 240;
/** Em aparelhos lentos a gota pula quadros, mas chega no mesmo tempo. */
const MAX_FRAME = 0.25;
/** Quanto a gota pode estufar além da altura do item ao pousar. */
const MAX_SWELL = 2;

const stepSpring = (
  spring: Spring,
  target: number,
  { speed, damping }: { speed: number; damping: number },
) => {
  spring.v += (speed * speed * (target - spring.x) - 2 * damping * speed * spring.v) * STEP;
  spring.x += spring.v * STEP;
};

/** Contorno da gota: duas pontas redondas ligadas por um pescoço, que some quando ela para. */
function dropPath(start: number, end: number, top: number, height: number, neck: number) {
  const n = (value: number) => value.toFixed(2);
  const r = height / 2;
  const x1 = start + r;
  const x2 = Math.max(x1, end - r);
  const middle = (x1 + x2) / 2;
  const flat = x2 - x1;
  const bottom = top + height;
  const near = flat * 0.28;
  const far = flat * 0.22;
  return (
    `M${n(x1)} ${n(top)}` +
    `C${n(x1 + near)} ${n(top)} ${n(middle - far)} ${n(top + neck)} ${n(middle)} ${n(top + neck)}` +
    `C${n(middle + far)} ${n(top + neck)} ${n(x2 - near)} ${n(top)} ${n(x2)} ${n(top)}` +
    `A${n(r)} ${n(r)} 0 0 1 ${n(x2)} ${n(bottom)}` +
    `C${n(x2 - near)} ${n(bottom)} ${n(middle + far)} ${n(bottom - neck)} ${n(middle)} ${n(bottom - neck)}` +
    `C${n(middle - far)} ${n(bottom - neck)} ${n(x1 + near)} ${n(bottom)} ${n(x1)} ${n(bottom)}` +
    `A${n(r)} ${n(r)} 0 0 1 ${n(x1)} ${n(top)}Z`
  );
}

/**
 * Leva a gota até o item `target` da lista. `listRef` vai na lista de itens e `dropRef`
 * na camada colorida por cima dela, que é recortada no formato da gota.
 */
export function useLiquidDrop(target: number) {
  const listRef = useRef<HTMLUListElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<(index: number) => void>(() => {});

  useLayoutEffect(() => {
    const list = listRef.current;
    const drop = dropRef.current;
    if (!list || !drop) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const left: Spring = { x: 0, v: 0 };
    const right: Spring = { x: 0, v: 0 };
    const neck: Spring = { x: 0, v: 0 };
    const goal = { index: -1, left: 0, right: 0, top: 0, height: 0 };
    let movingRight = true;
    let frame = 0;
    let last = 0;

    const measure = () => {
      // Mede o texto da própria camada recortada: a gota fica sempre centralizada nele.
      const item = drop.children[goal.index] as HTMLElement | undefined;
      if (!item) return;
      const area = drop.getBoundingClientRect();
      const box = item.getBoundingClientRect();
      goal.left = box.left - area.left;
      goal.right = box.right - area.left;
      goal.top = box.top - area.top;
      goal.height = box.height;
    };

    const draw = () => {
      drop.style.clipPath = `path("${dropPath(left.x, right.x, goal.top, goal.height, neck.x)}")`;
    };

    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      Object.assign(left, { x: goal.left, v: 0 });
      Object.assign(right, { x: goal.right, v: 0 });
      Object.assign(neck, { x: 0, v: 0 });
      draw();
    };

    const isSettled = () =>
      Math.abs(left.x - goal.left) + Math.abs(right.x - goal.right) + Math.abs(neck.x) < 0.15 &&
      Math.abs(left.v) + Math.abs(right.v) + Math.abs(neck.v) < 4;

    const animate = (now: number) => {
      const steps = Math.round(Math.min((now - last) / 1000, MAX_FRAME) / STEP);
      last = now;
      for (let i = 0; i < steps; i++) {
        stepSpring(left, goal.left, movingRight ? TAIL : HEAD);
        stepSpring(right, goal.right, movingRight ? HEAD : TAIL);
        const stretch = Math.max(0, right.x - left.x - (goal.right - goal.left));
        stepSpring(neck, Math.min(goal.height * MAX_NECK, stretch * 0.2), NECK);
        neck.x = Math.max(neck.x, -MAX_SWELL);
      }
      if (isSettled()) {
        rest();
        return;
      }
      draw();
      frame = requestAnimationFrame(animate);
    };

    moveRef.current = (index) => {
      const isFirst = goal.index < 0;
      goal.index = index;
      measure();
      if (isFirst || reducedMotion.matches) {
        rest();
        return;
      }
      movingRight = goal.left + goal.right > left.x + right.x;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };

    // A largura dos itens muda quando a fonte carrega ou a tela gira.
    const observer = new ResizeObserver(() => {
      if (goal.index < 0) return;
      measure();
      rest();
    });
    observer.observe(list);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => moveRef.current(target), [target]);

  return { listRef, dropRef };
}
