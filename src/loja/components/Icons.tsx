import type { ReactNode } from "react";
import type { PartIcon } from "../types.ts";
import instagram from "./instagram.svg";
import whatsapp from "./whatsapp.svg";

function Icon({ children, viewBox = "0 0 24 24" }: { children: ReactNode; viewBox?: string }) {
  return (
    <svg className="icon" viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const IconLeft = () => (
  <Icon>
    <path d="M20 12H4m7-7-7 7 7 7" />
  </Icon>
);

export const IconRight = () => (
  <Icon>
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </Icon>
);

export const IconChevron = ({ direction }: { direction: "left" | "right" }) => (
  <Icon>
    <path d={direction === "left" ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
  </Icon>
);

export const IconDelivery = () => (
  <Icon>
    <path d="M3 5h12v12H6m9-9h4l3 4v5h-2m-5 0h-4" />
    <circle cx="8.5" cy="17.5" r="2.5" />
    <circle cx="17.5" cy="17.5" r="2.5" />
    <path d="M3 9h5m-7 4h7" />
  </Icon>
);

export const IconPlus = () => (
  <Icon>
    <path d="M12 4v16M4 12h16" />
  </Icon>
);

export const IconClose = () => (
  <Icon>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);

export const IconMenu = () => (
  <Icon>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
);

export const IconMoon = () => (
  <Icon>
    <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z" />
  </Icon>
);

export const IconSun = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icon>
);

export const IconCheck = () => (
  <Icon>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

export const IconBag = () => (
  <Icon>
    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8zm4 0V6.5a3 3 0 0 1 6 0V8" />
  </Icon>
);

export const IconInstagram = () => (
  <img className="icon" src={instagram} alt="" aria-hidden="true" />
);

export const IconWhatsApp = () => (
  <img className="icon" src={whatsapp} alt="" aria-hidden="true" />
);

const partIcons: Record<PartIcon, ReactNode> = {
  wheels: (
    <>
      <circle cx="16" cy="16" r="12.5" />
      <circle cx="16" cy="16" r="2" />
      <path d="M16 3.5V14m0 4v10.5M5.2 9.75l9.1 5.25m3.4 2 9.1 5.25m0-12.5-9.1 5.25m-3.4 2-9.1 5.25" />
    </>
  ),
  saddle: (
    <path d="M5 10c3-3 8-3 12-1l5 2 6-1c2.4-.4 3.1 2.7.9 3.4l-9 3.3c-3.6 1.3-5.9 3.4-9.5 3.3H6c-2 0-3.5-1.5-3.5-3.5V15c0-2 .8-3.8 2.5-5zm9 9 2 5h5" />
  ),
  handlebar: <path d="M4 9v4a3 3 0 0 0 3 3h18a3 3 0 0 0 3-3V9M4 9h5m19 0h-5m-7 7v9m-3 0h6" />,
  basket: (
    <path d="M3 11h26l-2.8 13a2 2 0 0 1-2 1.6H7.8a2 2 0 0 1-2-1.6L3 11zm7 0 4-6m8 6-4-6m-8 10 1 6m5-6v6m6-6-1 6" />
  ),
};

export function PartIconSvg({ icon }: { icon: PartIcon }) {
  return <Icon viewBox="0 0 32 32">{partIcons[icon]}</Icon>;
}
