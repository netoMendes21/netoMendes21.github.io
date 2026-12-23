import { useEffect, useLayoutEffect, useRef } from "react";
import "./drivetrain.css";

/**
 * Transmissão de bike vista pelo lado da corrente: cassete atrás, coroa na
 * frente e a corrente completa entre os dois, elo por elo.
 *
 * Medidas em unidades do SVG. O passo da corrente define o raio das
 * engrenagens, então cada rolete encaixa de verdade entre dois dentes.
 */
const PITCH = 12;
const RING_TEETH = 34;
const COG_TEETH = 15;
const TAU = 2 * Math.PI;
const pitchRadius = (teeth: number) => PITCH / (2 * Math.sin(Math.PI / teeth));
const RING = pitchRadius(RING_TEETH);
const COG = pitchRadius(COG_TEETH);
/** Engrenagens maiores do cassete, atrás da que está em uso. */
const CASSETTE = [28, 24, 20] as const;
const PAD = 8;
const LEFT = pitchRadius(CASSETTE[0]) + PAD;
const HEIGHT = 2 * (RING + PAD);
const MIDDLE = HEIGHT / 2;

const at = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;

/** Contorno de engrenagem: vãos redondos na medida do rolete e dentes afinados. */
function gearPath(teeth: number, roller = 3.9, height = 4.6) {
  const radius = pitchRadius(teeth);
  const step = TAU / teeth;
  const half = Math.asin(roller / radius);
  let path = "";
  for (let index = 0; index < teeth; index++) {
    const gap = index * step;
    path += `${index ? "L" : "M"}${at(radius + 0.6, gap - half)}A${roller} ${roller} 0 0 0 ${at(radius + 0.6, gap + half)}`;
    path += `L${at(radius + height, gap + step / 2 - step * 0.1)}L${at(radius + height, gap + step / 2 + step * 0.1)}`;
  }
  return `${path}Z`;
}

const circle = (radius: number, x = 0, y = 0) =>
  `M${x + radius} ${y}A${radius} ${radius} 0 1 0 ${x - radius} ${y}A${radius} ${radius} 0 1 0 ${x + radius} ${y}Z`;

/** Furos de alívio distribuídos em volta do centro. */
const holes = (count: number, distance: number, radius: number, offset = 0) =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * TAU + offset;
    return circle(radius, distance * Math.cos(angle), distance * Math.sin(angle));
  }).join("");

const CASSETTE_GEARS = CASSETTE.map(
  (teeth, index) =>
    gearPath(teeth) + (index < 2 ? holes(7, pitchRadius(teeth) - 9.5, 3.1, index * 0.3) : ""),
);
const ringPath = gearPath(RING_TEETH) + circle(RING - 17);
const arms = [0, 72, 144, 216, 288];
/** Placa da corrente em forma de oito, entre dois pinos. */
const PLATE =
  "M0-4.3C2.6-4.3 3.6-2.9 6-2.9S9.4-4.3 12-4.3A4.3 4.3 0 0 1 12 4.3C9.4 4.3 8.4 2.9 6 2.9S2.6 4.3 0 4.3A4.3 4.3 0 0 1 0-4.3Z";

/** Percurso da corrente, medido em elos. */
function route(distance: number) {
  const lean = Math.asin((RING - COG) / distance);
  const run = Math.sqrt(distance ** 2 - (RING - COG) ** 2) / PITCH;
  const overRing = ((Math.PI + 2 * lean) / TAU) * RING_TEETH;
  const overCog = ((Math.PI - 2 * lean) / TAU) * COG_TEETH;
  return { lean, run, overRing, total: 2 * run + overRing + overCog };
}

/** Ajusta a distância entre os eixos para fechar em um número par de elos. */
function fitChain(target: number) {
  const links = 2 * Math.round(route(target).total / 2);
  let low = target - 2 * PITCH;
  let high = target + 2 * PITCH;
  for (let step = 0; step < 30; step++) {
    const middle = (low + high) / 2;
    if (route(middle).total < links) low = middle;
    else high = middle;
  }
  return { distance: low, links, ...route(low) };
}

const SVG = "http://www.w3.org/2000/svg";

export function Drivetrain({ reduced }: { reduced: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const paintRef = useRef<(travel: number) => void>(() => {});
  const travelRef = useRef(0);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    const inner = svg.querySelector("[data-links='inner']")!;
    const outer = svg.querySelector("[data-links='outer']")!;
    const ringSpin = svg.querySelector("[data-spin='ring']")!;
    const cogSpin = svg.querySelector("[data-spin='cog']")!;
    const ringPlace = svg.querySelector("[data-place='ring']")!;
    const shines = [...svg.querySelectorAll("[data-shine]")];

    const measure = () => {
      const { width, height } = box.getBoundingClientRect();
      if (!width || !height) return;
      const units = width / (height / HEIGHT);
      const right = RING + PAD;
      const chain = fitChain(Math.max(RING + COG + 40, units - LEFT - right));
      const spare = units - LEFT - right - chain.distance;
      const startX = LEFT + spare / 2;
      svg.setAttribute("viewBox", `${-startX} ${-MIDDLE} ${units} ${HEIGHT}`);
      ringPlace.setAttribute("transform", `translate(${chain.distance} 0)`);

      const links = Array.from({ length: chain.links }, (_, index) => {
        const link = document.createElementNS(SVG, "use");
        link.setAttribute("href", index % 2 ? "#drivetrain-inner" : "#drivetrain-outer");
        return link;
      });
      inner.replaceChildren(...links.filter((_, index) => index % 2));
      outer.replaceChildren(...links.filter((_, index) => index % 2 === 0));

      const top = -Math.PI / 2 - chain.lean;
      const ringStep = TAU / RING_TEETH;
      const cogStep = TAU / COG_TEETH;
      const arcEnd = chain.run + chain.overRing;
      const lowerEnd = arcEnd + chain.run;
      const bottom = top + chain.overRing * ringStep;

      /** Posição do pino a `u` elos do início do trecho de cima. */
      const pin = (position: number): [number, number] => {
        const u = ((position % chain.links) + chain.links) % chain.links;
        if (u < chain.run) {
          const progress = u / chain.run;
          return [
            COG * Math.cos(top) + (chain.distance + (RING - COG) * Math.cos(top)) * progress,
            COG * Math.sin(top) + (RING - COG) * Math.sin(top) * progress,
          ];
        }
        if (u < arcEnd) {
          const angle = top + (u - chain.run) * ringStep;
          return [chain.distance + RING * Math.cos(angle), RING * Math.sin(angle)];
        }
        if (u < lowerEnd) {
          const progress = (u - arcEnd) / chain.run;
          return [
            chain.distance +
              RING * Math.cos(bottom) +
              (-chain.distance + (COG - RING) * Math.cos(bottom)) * progress,
            RING * Math.sin(bottom) + (COG - RING) * Math.sin(bottom) * progress,
          ];
        }
        const angle = bottom + (u - lowerEnd) * cogStep;
        return [COG * Math.cos(angle), COG * Math.sin(angle)];
      };

      const degrees = 180 / Math.PI;
      paintRef.current = (travel) => {
        let [x, y] = pin(travel);
        links.forEach((link, index) => {
          const [nextX, nextY] = pin(index + 1 + travel);
          link.setAttribute(
            "transform",
            `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(Math.atan2(nextY - y, nextX - x) * degrees).toFixed(2)})`,
          );
          x = nextX;
          y = nextY;
        });
        // Os vãos dos dentes acompanham os pinos que passam por eles.
        const ringAngle = (top + (travel - chain.run) * ringStep) * degrees;
        const cogAngle = (bottom + (travel - lowerEnd) * cogStep) * degrees;
        ringSpin.setAttribute("transform", `rotate(${ringAngle})`);
        cogSpin.setAttribute("transform", `rotate(${cogAngle})`);
        // A luz fica parada enquanto o metal gira.
        for (const shine of shines) {
          shine.setAttribute(
            "gradientTransform",
            `rotate(${-(shine.getAttribute("data-shine") === "ring" ? ringAngle : cogAngle)})`,
          );
        }
      };
      paintRef.current(travelRef.current);
    };

    const sizes = new ResizeObserver(measure);
    sizes.observe(box);
    measure();
    return () => sizes.disconnect();
  }, []);

  // A rolagem da página pedala; ao parar, a roda livre ainda gira um pouco.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced) return;
    let frame = 0;
    let visible = false;
    const target = () => window.scrollY * 0.055;
    const step = () => {
      const gap = target() - travelRef.current;
      travelRef.current += gap * 0.12;
      paintRef.current(travelRef.current);
      frame = visible && Math.abs(gap) > 0.004 ? requestAnimationFrame(step) : 0;
    };
    const pedal = () => {
      if (visible && !frame) frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      // Entra em cena já embalada, sem girar tudo o que rolou antes.
      if (entry.isIntersecting && !visible) travelRef.current = target() - 5;
      visible = entry.isIntersecting;
      pedal();
    });
    observer.observe(svg);
    window.addEventListener("scroll", pedal, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pedal);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="drivetrain" aria-hidden="true">
      <svg ref={svgRef} viewBox={`${-LEFT} ${-MIDDLE} 400 ${HEIGHT}`} focusable="false">
        <defs>
          <linearGradient
            id="drivetrain-ring-metal"
            data-shine="ring"
            gradientUnits="userSpaceOnUse"
            x1="-50"
            y1="-70"
            x2="50"
            y2="70"
          >
            <stop offset="0" stopColor="#f7f9fb" />
            <stop offset="0.28" stopColor="#aeb7c2" />
            <stop offset="0.46" stopColor="#e9edf2" />
            <stop offset="0.62" stopColor="#8b95a2" />
            <stop offset="0.82" stopColor="#c9d0d8" />
            <stop offset="1" stopColor="#79838f" />
          </linearGradient>
          <linearGradient
            id="drivetrain-spider-metal"
            data-shine="ring"
            gradientUnits="userSpaceOnUse"
            x1="-34"
            y1="-48"
            x2="34"
            y2="48"
          >
            <stop offset="0" stopColor="#5b626c" />
            <stop offset="0.4" stopColor="#262b32" />
            <stop offset="0.7" stopColor="#3b424b" />
            <stop offset="1" stopColor="#14171b" />
          </linearGradient>
          <linearGradient
            id="drivetrain-cog-metal"
            data-shine="cog"
            gradientUnits="userSpaceOnUse"
            x1="-38"
            y1="-52"
            x2="38"
            y2="52"
          >
            <stop offset="0" stopColor="#eef1f5" />
            <stop offset="0.35" stopColor="#929ca8" />
            <stop offset="0.55" stopColor="#cfd6dd" />
            <stop offset="1" stopColor="#66707c" />
          </linearGradient>
          <linearGradient id="drivetrain-outer-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbfcfd" />
            <stop offset="0.45" stopColor="#bcc4cd" />
            <stop offset="1" stopColor="#7d8793" />
          </linearGradient>
          <linearGradient id="drivetrain-inner-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a4adb8" />
            <stop offset="0.5" stopColor="#6d7682" />
            <stop offset="1" stopColor="#454c56" />
          </linearGradient>
          <radialGradient id="drivetrain-pin-metal" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.5" stopColor="#a3acb7" />
            <stop offset="1" stopColor="#4b535d" />
          </radialGradient>
          <g id="drivetrain-inner">
            <path
              d={PLATE}
              fill="url(#drivetrain-inner-metal)"
              stroke="#2b3037"
              strokeWidth="0.7"
            />
          </g>
          <g id="drivetrain-outer">
            <path
              d={PLATE}
              fill="url(#drivetrain-outer-metal)"
              stroke="#3a414a"
              strokeWidth="0.7"
            />
            <circle r="1.9" fill="url(#drivetrain-pin-metal)" stroke="#3a414a" strokeWidth="0.5" />
            <circle
              cx={PITCH}
              r="1.9"
              fill="url(#drivetrain-pin-metal)"
              stroke="#3a414a"
              strokeWidth="0.5"
            />
          </g>
        </defs>

        <g data-spin="cog">
          {CASSETTE_GEARS.map((path, index) => (
            <g key={index}>
              <path
                className="drivetrain-gear"
                fillRule="evenodd"
                fill="url(#drivetrain-cog-metal)"
                d={path}
              />
              {/* Quanto mais ao fundo, menos luz. */}
              <path fillRule="evenodd" fill="#14171b" opacity={0.42 - index * 0.14} d={path} />
            </g>
          ))}
          <path
            className="drivetrain-gear"
            fill="url(#drivetrain-cog-metal)"
            d={gearPath(COG_TEETH)}
          />
          <circle className="drivetrain-gear" r="17" fill="#2b3037" />
          <path
            className="drivetrain-notches"
            d={arms
              .concat(36, 108, 180, 252, 324)
              .map((angle) => `M${at(11, (angle * TAU) / 360)}L${at(15, (angle * TAU) / 360)}`)
              .join("")}
          />
          <circle className="drivetrain-gear" r="8" fill="url(#drivetrain-pin-metal)" />
          <circle r="3" fill="#14171b" />
        </g>

        <g data-place="ring">
          <g data-spin="ring">
            <path
              className="drivetrain-gear"
              fillRule="evenodd"
              fill="url(#drivetrain-ring-metal)"
              d={ringPath}
            />
            <circle className="drivetrain-groove" r={RING - 7.5} />
            <path
              className="drivetrain-gear"
              fill="url(#drivetrain-spider-metal)"
              d={arms
                .map((angle) => {
                  const turn = (offset: number) => ((angle + offset) * TAU) / 360;
                  return `M${at(15, turn(-46))}Q${at(23, turn(-12))} ${at(RING - 13, turn(-7.5))}A8.5 8.5 0 0 1 ${at(RING - 13, turn(7.5))}Q${at(23, turn(12))} ${at(15, turn(46))}Z`;
                })
                .join("")}
            />
            <circle className="drivetrain-gear" r="19" fill="url(#drivetrain-spider-metal)" />
            {arms.map((angle) => (
              <g key={angle} transform={`rotate(${angle}) translate(${RING - 13} 0)`}>
                <circle className="drivetrain-gear" r="4.3" fill="#e6312b" />
                <path d="M-1.9 0-0.95-1.65H0.95L1.9 0 0.95 1.65H-0.95Z" fill="#5c0f0c" />
              </g>
            ))}
            <circle className="drivetrain-gear" r="10" fill="url(#drivetrain-pin-metal)" />
            <path d="M-4.6 0-2.3-4H2.3L4.6 0 2.3 4H-2.3Z" fill="#14171b" />
          </g>
        </g>

        <g data-links="inner" />
        <g data-links="outer" />
      </svg>
    </div>
  );
}
