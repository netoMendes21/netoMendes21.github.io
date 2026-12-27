import { useCallback, useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { StoreConfig } from "../types.ts";
import { useActiveSection } from "../hooks/useActiveSection.ts";
import { useAutoHideNav } from "../hooks/useAutoHideNav.ts";
import { IconBag, IconClose, IconInstagram, IconMenu, IconMoon, IconSun } from "./Icons.tsx";

type PageSection = readonly [id: string, label: string];
/** Seções do menu fixo, na ordem em que aparecem na página. */
const FULL_SECTIONS: readonly PageSection[] = [
  ["bicicletas", "Bicicletas"],
  ["produtos", "Produtos"],
  ["servicos", "Serviços"],
];
/** Loja sem produtos e serviços: o menu leva às bikes e ao rodapé. */
const BASIC_SECTIONS: readonly PageSection[] = [
  ["bicicletas", "Bicicletas"],
  ["contato", "Contato"],
];

/** Largura em que os links recolhem em um botão. O menu de duas seções cabe em qualquer tela. */
function collapseWidth({ catalog, showcase }: StoreConfig) {
  if (!catalog) return 0;
  if (showcase !== "rolling") return 520;
  return catalog.sections ? 760 : 0;
}

interface StoreNavProps {
  config: StoreConfig;
  navRef: RefObject<HTMLElement | null>;
  bagLinkRef: RefObject<HTMLAnchorElement | null>;
  bagCount: number;
  viewportWidth: number;
  /** A ficha ou o configurador está aberto. */
  opened: boolean;
  ready: boolean;
  darkTheme: boolean;
  reduced: boolean;
  onToggleTheme: () => void;
  onShowLineup: () => void;
  onShowDetails: () => void;
  onShowAbout: () => void;
  onShowBag: () => void;
}

export function StoreNav({
  config,
  navRef,
  bagLinkRef,
  bagCount,
  viewportWidth,
  opened,
  ready,
  darkTheme,
  reduced,
  onToggleTheme,
  onShowLineup,
  onShowDetails,
  onShowAbout,
  onShowBag,
}: StoreNavProps) {
  const { catalog, copy, lineName, name } = config;
  const isCatalog = Boolean(catalog);
  const isRolling = config.showcase === "rolling";
  const sections = catalog?.sections ? FULL_SECTIONS : BASIC_SECTIONS;
  const sectionIds = useMemo(() => sections.map(([id]) => id), [sections]);
  const nameSuffix = name.startsWith(`${lineName} `) ? name.slice(lineName.length + 1) : "";

  const linksId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const collapsed = viewportWidth < collapseWidth(config);
  const activeSection = useActiveSection(sectionIds, isRolling);
  const hidden = useAutoHideNav(navRef, isRolling);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!collapsed) setMenuOpen(false);
  }, [collapsed]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target))
        setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      closeMenu();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeMenu, menuOpen, navRef]);

  return (
    <nav
      className={`site-nav${opened ? " inv" : ""}`}
      ref={navRef}
      aria-label="Navegação da loja"
      data-menu-collapsed={collapsed || undefined}
      data-scroll-hidden={(hidden && !menuOpen) || undefined}
      inert={!ready}
    >
      <a
        className="logo"
        href="#bikes"
        aria-label={isCatalog ? name : undefined}
        onClick={(event) => {
          if (!isRolling) event.preventDefault();
          if (menuOpen) closeMenu();
          onShowLineup();
        }}
      >
        {config.logo ? (
          <img
            className={isCatalog ? "catalog-emblem" : undefined}
            src={config.logo}
            alt={isCatalog ? "" : name}
            data-ready={isCatalog ? ready : undefined}
          />
        ) : (
          name
        )}
        {config.alternateLogo && (
          <img
            className="catalog-emblem catalog-emblem-alternate"
            src={config.alternateLogo}
            alt=""
          />
        )}
      </a>
      {isCatalog && (
        <h1
          className={
            config.logoIsSymbol ? "nav-store-name" : isRolling ? "sr-only" : "catalog-store-name"
          }
        >
          {nameSuffix ? (
            <>
              {lineName} <em className="model-word">{nameSuffix}</em>
            </>
          ) : (
            name
          )}
        </h1>
      )}
      {collapsed && (
        <button
          className="catalog-nav-toggle"
          type="button"
          ref={toggleRef}
          aria-controls={linksId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
      )}
      <div
        id={linksId}
        className="nav-links"
        hidden={collapsed && !menuOpen}
        onClick={(event) => {
          if (menuOpen && event.target instanceof Element && event.target.closest("a")) closeMenu();
        }}
      >
        {isRolling ? (
          sections.map(([section, label]) => (
            <a
              key={section}
              href={`#${section}`}
              aria-current={activeSection === section ? "location" : undefined}
              onClick={onShowLineup}
            >
              {label}
            </a>
          ))
        ) : (
          <>
            <a
              href="#bikes"
              onClick={(event) => {
                event.preventDefault();
                onShowLineup();
              }}
            >
              {copy.navBikes}
            </a>
            <a
              href="#configuration"
              className="nav-extra"
              onClick={(event) => {
                event.preventDefault();
                onShowDetails();
              }}
            >
              {copy.navParts}
            </a>
            <a
              href="#sobre"
              className="nav-extra"
              aria-haspopup="dialog"
              onClick={(event) => {
                event.preventDefault();
                onShowAbout();
              }}
            >
              {copy.navAbout}
            </a>
            {config.catalog ? (
              <a
                href={config.catalog.url}
                className="catalog-nav-instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram da ${name}`}
              >
                <IconInstagram />
                Instagram
              </a>
            ) : (
              <a
                href="#sacola"
                className="bag-link"
                ref={bagLinkRef}
                aria-haspopup="dialog"
                onClick={(event) => {
                  event.preventDefault();
                  onShowBag();
                }}
              >
                <IconBag />
                {config.copy.bag}
                <span className="bag-count">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={bagCount}
                      initial={{ y: "-100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "100%", opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.3 }}
                    >
                      {bagCount}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </a>
            )}
          </>
        )}
      </div>
      {config.darkStage && (
        <button
          className="store-theme-toggle"
          type="button"
          aria-label="Modo escuro"
          aria-pressed={darkTheme}
          title={darkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
          onClick={onToggleTheme}
        >
          {darkTheme ? <IconSun /> : <IconMoon />}
        </button>
      )}
    </nav>
  );
}
