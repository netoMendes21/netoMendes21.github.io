import type { BikeWheel, BikeWheels } from "../types.ts";

/**
 * Separa as rodas de uma foto de bike para que elas possam girar.
 *
 * A foto continua sendo um arquivo só: no navegador ela vira três camadas
 * (roda traseira, roda dianteira e o restante da bike com o aro vazado).
 * Em cada roda gira apenas o anel externo (pneu, aro e pontas dos raios).
 * Os trechos onde o quadro, o garfo ou a corrente passam na frente do pneu
 * ficam parados, por cima.
 */

/** Ângulos em graus, no sentido horário a partir do topo da roda. */
interface Ring {
  inner: number;
  guards: readonly (readonly [from: number, to: number])[];
}

const REAR: Ring = {
  inner: 0.76,
  guards: [
    [33, 61],
    [74, 134],
  ],
};
const FRONT: Ring = { inner: 0.6, guards: [[326, 353]] };
const OUTER = 1.02;
/** Folga da textura em volta do pneu, relativa ao raio. */
export const WHEEL_BLEED = 1.05;

interface WheelLayers {
  body: HTMLCanvasElement;
  rear: HTMLCanvasElement;
  front: HTMLCanvasElement;
}

const radians = (degrees: number) => ((degrees - 90) * Math.PI) / 180;

function sector(context: CanvasRenderingContext2D, ring: Ring, from: number, to: number) {
  context.moveTo(OUTER * Math.cos(radians(from)), OUTER * Math.sin(radians(from)));
  context.arc(0, 0, OUTER, radians(from), radians(to));
  context.arc(0, 0, ring.inner, radians(to), radians(from), true);
  context.closePath();
}

/** Trechos livres do anel: tudo o que não está atrás do quadro. */
function freeSectors({ guards }: Ring) {
  return guards.map(([, end], index) => {
    const next = guards[(index + 1) % guards.length][0];
    return [end, next > end ? next : next + 360] as const;
  });
}

/** Menor giro que leva um trecho livre da roda até o trecho encoberto. */
function patchShift(ring: Ring, from: number, to: number) {
  const free = freeSectors(ring);
  for (let shift = 5; shift < 360; shift += 5) {
    const fits = free.some(([start, end]) =>
      [-360, 0, 360].some((turn) => from - shift + turn >= start && to - shift + turn <= end),
    );
    if (fits) return shift;
  }
  return 180;
}

function wheelTexture(image: HTMLImageElement, wheel: BikeWheel, ring: Ring) {
  const [x, y, rx, ry] = wheel;
  const size = Math.ceil(2 * WHEEL_BLEED * ry * image.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return null;

  // Unidade = raio da roda, origem no cubo: a elipse da foto vira um círculo.
  context.translate(size / 2, size / 2);
  context.scale(size / (2 * WHEEL_BLEED), size / (2 * WHEEL_BLEED));
  const paint = () => context.drawImage(image, -x / rx, -y / ry, 1 / rx, 1 / ry);

  for (const [from, to] of ring.guards) {
    context.save();
    context.beginPath();
    sector(context, ring, from - 0.6, to + 0.6);
    context.clip();
    context.rotate((patchShift(ring, from - 0.6, to + 0.6) * Math.PI) / 180);
    paint();
    context.restore();
  }

  context.beginPath();
  for (const [from, to] of freeSectors(ring)) sector(context, ring, from, to);
  context.clip();
  context.clearRect(-2, -2, 4, 4);
  paint();
  return canvas;
}

export function splitWheels(
  image: HTMLImageElement,
  wheels: BikeWheels,
  rearRack?: readonly [from: number, to: number],
  fork?: readonly [from: number, to: number],
): WheelLayers | null {
  const { naturalWidth: width, naturalHeight: height } = image;
  if (!width || !height) return null;

  const body = document.createElement("canvas");
  body.width = width;
  body.height = height;
  const context = body.getContext("2d");
  const rearRing = rearRack ? { ...REAR, guards: [...REAR.guards, rearRack] } : REAR;
  const frontRing = fork ? { ...FRONT, guards: [fork] } : FRONT;
  const rear = wheelTexture(image, wheels[0], rearRing);
  const front = wheelTexture(image, wheels[1], frontRing);
  if (!context || !rear || !front) return null;

  context.drawImage(image, 0, 0);
  context.globalCompositeOperation = "destination-out";
  wheels.forEach(([x, y, rx, ry], index) => {
    const ring = index === 0 ? rearRing : frontRing;
    context.save();
    context.translate(x * width, y * height);
    context.scale(rx * width, ry * height);
    context.beginPath();
    for (const [from, to] of freeSectors(ring)) sector(context, ring, from, to);
    context.fill();
    context.restore();
  });
  return { body, rear, front };
}
