import type { ReactNode } from "react";
import type { PartIcon } from "../types.ts";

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
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.4" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

export const IconWhatsApp = () => (
  <Icon>
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8.2 19L4 20z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.8-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-1.8L9 9.5z" />
  </Icon>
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
