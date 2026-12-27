import { useLayoutEffect, useRef } from "react";
import { clamp, lerp, out3 } from "../engine/math.ts";
import "./delivery-scene.css";

/**
 * Tarja de busca e entrega contada como uma cena em loop:
 *   1. a caminhonete chega carregada, a bike desce a rampa e entra na garagem;
 *   2. ela volta vazia, a bike sai da garagem e sobe na caçamba.
 * Ao ir embora, a caminhonete "puxa" a troca da frase.
 *
 * Tudo é função do tempo (`paint(t)`), em unidades do SVG: altura 120, chão em 108.
 */
const HEIGHT = 120;
const GROUND = 108;
const TRUCK = { length: 150, wheel: 13, bed: 30, bedCenter: 44, tail: 5 };
const RAMP = 34;
const BIKE = { reach: 16, wheel: 10.5 };
const HOUSE = { width: 120, garage: 76 };
/** Distância entre a casa e o ponto em que a caminhonete para. */
const PARKED = HOUSE.width + RAMP + 3;
const CYCLE = 8.2;
const LEAVE = 4.7;
const LOOP = 2 * CYCLE;
/** Quadro mostrado para quem prefere menos movimento. */
const STILL = 3.05;

const span = (time: number, from: number, to: number) => clamp((time - from) / (to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);
const launch = (t: number) => t ** 2.1;
const degrees = (length: number, radius: number) => (length / radius) * (180 / Math.PI);

interface DeliverySceneProps {
  notice: string;
  highlight?: string;
  driver?: string;
  /** Nome da loja na lateral da caminhonete. */
  plate?: string;
  reduced: boolean;
}

export function DeliveryScene({ notice, highlight, driver, plate, reduced }: DeliverySceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const clock = useRef(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const part = (name: string) => svg.querySelector<SVGGElement>(`[data-part="${name}"]`)!;
    const parts = {
      house: part("house"),
      door: part("door"),
      front: part("house-front"),
      light: part("light"),
      heart: part("heart"),
      bike: part("bike"),
      truck: part("truck"),
      body: part("body"),
      ramp: part("ramp"),
      dust: part("dust"),
      wheels: [...svg.querySelectorAll<SVGGElement>("[data-spin='truck']")],
      bikeWheels: [...svg.querySelectorAll<SVGGElement>("[data-spin='bike']")],
      puffs: [...svg.querySelectorAll<SVGCircleElement>("[data-part='dust'] circle")],
    };
    const [messageA, messageB] = root.querySelectorAll<HTMLElement>(".delivery-message");
    let width = 0;
    let scale = 1;
    let houseX = 20;

    const paint = (time: number) => {
      const loop = time % LOOP;
      const picking = loop >= CYCLE;
      const t = loop % CYCLE;
      const stop = houseX + PARKED;
      const exit = width + 40;

      // Caminhonete: chega, freia, espera e vai embora.
      const entry = -TRUCK.length - 50;
      const truckX =
        t < LEAVE
          ? lerp(entry, stop, out3(span(t, 0, 1.9)))
          : lerp(stop, exit, launch(span(t, LEAVE, LEAVE + 2.3)));
      const dip =
        2.2 * Math.sin(Math.PI * span(t, 1.15, 1.85)) -
        1.8 * Math.sin(Math.PI * span(t, LEAVE, LEAVE + 0.8));
      const load = Math.sin(Math.PI * span(t, picking ? 3.35 : 2.4, picking ? 4 : 3)) * 1.4;
      const bounce = t < 1.4 || t > LEAVE + 0.3 ? Math.sin(truckX / 9) * 0.5 : 0;
      parts.truck.setAttribute("transform", `translate(${truckX} ${GROUND})`);
      parts.body.setAttribute("transform", `translate(0 ${bounce}) rotate(${dip - load} 75 -13)`);
      parts.wheels.forEach((wheel) =>
        wheel.setAttribute("transform", `rotate(${degrees(truckX, TRUCK.wheel)})`),
      );

      // Rampa e portão da garagem.
      const rampOpen = smooth(span(t, 1.85, 2.3)) * (1 - smooth(span(t, 4.15, 4.55)));
      const rampAngle = -360 + Math.atan2(TRUCK.bed, -RAMP) * (180 / Math.PI);
      const rampLength = lerp(13, Math.hypot(TRUCK.bed, RAMP), rampOpen);
      parts.ramp.setAttribute(
        "transform",
        `translate(${TRUCK.tail} ${-TRUCK.bed}) rotate(${lerp(-90, rampAngle, rampOpen)}) scale(${rampLength / 45} 1)`,
      );
      const doorOpen =
        smooth(span(t, 1.6, 2.2)) * (1 - smooth(span(t, picking ? 3.3 : 4, picking ? 3.8 : 4.5)));
      parts.door.setAttribute("transform", `translate(0 ${-45 * doorOpen})`);

      // Bike: presa na caçamba, na rampa ou no chão, conforme onde cada roda está.
      const tail = truckX + TRUCK.tail;
      const floorAt = (x: number) => {
        if (x >= tail) return TRUCK.bed;
        if (rampOpen < 0.6 || x <= tail - RAMP) return 0;
        return TRUCK.bed * (1 - (tail - x) / RAMP);
      };
      const inBed = truckX + TRUCK.bedCenter;
      const inGarage = houseX + HOUSE.garage;
      const ride = smooth(span(t, 2.4, 4));
      const riding = picking ? ride : 1 - ride;
      const bikeX = lerp(inGarage, inBed, riding);
      const carried = riding === 1;
      const rear = carried ? TRUCK.bed : floorAt(bikeX - BIKE.reach);
      const front = carried ? TRUCK.bed : floorAt(bikeX + BIKE.reach);
      const tilt = Math.atan2(front - rear, 2 * BIKE.reach) * (-180 / Math.PI);
      const hidden = picking ? t < 1.6 : t > 4.5;
      parts.bike.setAttribute("visibility", hidden ? "hidden" : "visible");
      parts.bike.setAttribute(
        "transform",
        `translate(${bikeX} ${GROUND - (rear + front) / 2 + (carried ? bounce : 0)}) rotate(${tilt}) scale(${picking ? 1 : -1} 1)`,
      );
      const rolled = degrees(carried ? 0 : bikeX - inBed, BIKE.wheel) * (picking ? 1 : -1);
      parts.bikeWheels.forEach((wheel) => wheel.setAttribute("transform", `rotate(${rolled})`));

      // Casa: a luz acende quando a bike chega.
      const lit = picking ? 1 - span(t, 2.6, 3) : span(t, 4.4, 4.6);
      parts.light.setAttribute("opacity", String(lit));
      const cheer = picking ? 0 : span(t, 4.45, 6.3);
      parts.heart.setAttribute(
        "opacity",
        String(cheer === 0 || cheer === 1 ? 0 : Math.min(1, cheer * 6, (1 - cheer) * 3)),
      );
      parts.heart.setAttribute(
        "transform",
        `translate(${98 + 3 * Math.sin(cheer * 9)} ${-90 - 14 * cheer}) scale(${0.5 + 0.6 * out3(clamp(cheer * 4))})`,
      );

      // Poeira da arrancada.
      parts.puffs.forEach((puff, index) => {
        const age = span(t, LEAVE + index * 0.16, LEAVE + 0.8 + index * 0.16);
        puff.setAttribute("opacity", String(age === 0 || age === 1 ? 0 : 0.5 * (1 - age)));
        puff.setAttribute("cx", String(stop + 16 - 26 * age + index * 16));
        puff.setAttribute("cy", String(GROUND - 5 - 9 * age));
        puff.setAttribute("r", String(3 + 9 * age));
      });

      // A frase troca na passagem da caminhonete.
      if (messageA && messageB && !reduced) {
        const { left, width: textWidth } = messageBox;
        const seam = clamp(((truckX + TRUCK.length * 0.45) * scale - left) / textWidth);
        const wiped = t < LEAVE ? 0 : seam;
        const showing = picking ? messageB : messageA;
        const next = picking ? messageA : messageB;
        showing.style.clipPath = `inset(-20% 0 -20% ${100 * wiped}%)`;
        next.style.clipPath = `inset(-20% ${100 * (1 - wiped)}% -20% 0)`;
      }
    };

    let messageBox = { left: 0, width: 1 };
    const measure = () => {
      const box = svg.getBoundingClientRect();
      if (!box.height) return;
      scale = box.height / HEIGHT;
      width = box.width / scale;
      const text = messageA?.parentElement?.getBoundingClientRect();
      if (text) messageBox = { left: text.left - box.left, width: Math.max(1, text.width) };
      houseX = (parseFloat(getComputedStyle(root).scrollMarginLeft) || 14) / scale;
      svg.setAttribute("viewBox", `0 0 ${width} ${HEIGHT}`);
      parts.house.setAttribute("transform", `translate(${houseX} ${GROUND})`);
      parts.front.setAttribute("transform", `translate(${houseX} ${GROUND})`);
      paint(reduced ? STILL : clock.current);
    };

    const sizes = new ResizeObserver(measure);
    sizes.observe(root);
    measure();
    if (reduced) return () => sizes.disconnect();

    let frame = 0;
    let last = 0;
    let visible = false;
    let held = false;
    const tick = (now: number) => {
      // Ao voltar de uma pausa, continua de onde parou.
      clock.current += Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      paint(clock.current);
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !held) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    const hold = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      held = event.type === "pointerenter";
      update();
    };
    root.addEventListener("pointerenter", hold);
    root.addEventListener("pointerleave", hold);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      observer.disconnect();
      root.removeEventListener("pointerenter", hold);
      root.removeEventListener("pointerleave", hold);
    };
  }, [reduced]);

  return (
    <div className="delivery-scene" ref={rootRef} data-still={reduced || undefined}>
      <p className="sr-only">
        {notice}. {highlight}
      </p>
      <div className="delivery-text" aria-hidden="true">
        <p className="delivery-message">{notice}</p>
        {highlight && <p className="delivery-message delivery-message-highlight">{highlight}</p>}
      </div>
      <svg
        className="delivery-stage"
        ref={svgRef}
        viewBox={`0 0 900 ${HEIGHT}`}
        preserveAspectRatio="xMinYMax meet"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="delivery-garage">
            <rect x="46" y="-46" width="60" height="46" />
          </clipPath>
          <clipPath id="delivery-window">
            <path d="M93-63h17l11 20H93Z" />
          </clipPath>
        </defs>

        <line className="delivery-road" x1="0" x2="4000" y1={GROUND + 1.5} y2={GROUND + 1.5} />

        <g data-part="house">
          <path className="ink-fill" d="M82-98h13v26H82Z" fill="#e6312b" />
          <path className="ink-fill" d="M9 0v-60l51-36 51 36V0Z" fill="#fff" />
          <path d="M46 0v-46h60V0Z" fill="#26323f" />
          <path d="M46-9h60V0H46Z" fill="#3c4b5b" />
        </g>

        <g data-part="bike">
          {[-BIKE.reach, BIKE.reach].map((x) => (
            <g key={x} transform={`translate(${x} ${-BIKE.wheel})`}>
              <g data-spin="bike">
                <circle className="bike-tyre" r="9" />
                <path className="bike-spokes" d="M-8 0H8M0-8V8M-5.7-5.7 5.7 5.7M5.7-5.7-5.7 5.7" />
              </g>
            </g>
          ))}
          <path
            className="bike-frame-ink"
            d="M-16-10.5-2-11.5-7.5-25ZM-7.5-25 11-27-2-11.5M10-31 16-10.5"
          />
          <path
            className="bike-frame"
            d="M-16-10.5-2-11.5-7.5-25ZM-7.5-25 11-27-2-11.5M10-31 16-10.5"
          />
          <path className="bike-bar" d="M-12-27.5h9M-7.5-25v-2M9-32.5l5.5-1" />
          <circle cx="-2" cy="-11.5" r="3" fill="#161415" />
        </g>

        <g data-part="house-front">
          <g clipPath="url(#delivery-garage)">
            <g data-part="door">
              <path d="M46 0v-46h60V0Z" fill="#dce8f5" />
              <path className="ink-line-thin" d="M46-34.5h60M46-23h60M46-11.5h60" />
              <path className="ink-line" d="M70-5h12" />
            </g>
          </g>
          <path className="ink-line" d="M46 0v-46h60V0" />
          <path className="ink-fill" d="M17-22v-21h20v21Z" fill="#8fd2f2" />
          <g data-part="light">
            <path d="M17-22v-21h20v21Z" fill="#ffd34d" />
          </g>
          <path className="ink-line" d="M17-22v-21h20v21ZM27-43v21M17-32.5h20" />
          <path className="ink-fill" d="M60-97 1-57l5 7 54-36 54 36 5-7Z" fill="#009dda" />
          <circle className="ink-fill" cx="60" cy="-68" r="5.5" fill="#fff" />
          <path
            className="ink-fill"
            d="M10 0c-5-1-6-9 0-10 1-7 11-8 14-1 8-1 10 10 3 11Z"
            fill="#35a853"
          />
          <g data-part="heart" opacity="0">
            <path className="ink-fill" d="M0 6C-14-4-7-14 0-7 7-14 14-4 0 6Z" fill="#fff" />
          </g>
        </g>

        <g data-part="dust">
          {[0, 1, 2, 3].map((index) => (
            <circle key={index} fill="#fff" opacity="0" />
          ))}
        </g>

        <g data-part="truck">
          <g data-part="body">
            <g data-part="ramp">
              <path className="ink-fill" d="M0-1.5H45V2H0Z" fill="#ffd34d" />
            </g>
            <path
              className="ink-fill"
              d="M5-16v-22h79v-24q0-7 7-7h20q5 0 8 5l11 19h9q9 1 9 10v19Z"
              fill="#009dda"
            />
            <path className="ink-fill" d="M93-63h17l11 20H93Z" fill="#d8f0fb" />
            {driver && (
              <g clipPath="url(#delivery-window)">
                <image href={driver} x="92" y="-63.5" width="21.5" height="31" />
              </g>
            )}
            <path className="ink-line" d="M93-63h17l11 20H93Z" />
            <path className="ink-line-thin" d="M88-38v20M125-38v20M113-33h6" />
            <path d="M7-20h139v2.5H7Z" fill="#fff" />
            {plate && (
              <text className="delivery-plate" x="65" y="-25">
                {plate}
              </text>
            )}
            <path className="ink-fill" d="M141-37h7v7h-7Z" fill="#ffd34d" />
            <path className="ink-fill" d="M134-18h17v5h-17Z" fill="#fff" />
            <path className="ink-fill" d="M2-18h11v5H2Z" fill="#fff" />
          </g>
          {[32, 116].map((x) => (
            <g key={x} transform={`translate(${x} ${-TRUCK.wheel})`}>
              <g data-spin="truck">
                <circle r="13" fill="#161415" />
                <circle r="6.5" fill="#fff" />
                <path className="ink-line-thin" d="M-6 0H6M0-6V6" />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
