import { useRef, useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection.ts";
import { useLiquidDrop } from "../hooks/useLiquidDrop.ts";
import type { Theme } from "../hooks/useTheme.ts";

const menuItems = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];
const sectionIds = menuItems.map(({ id }) => id);

/** Espera antes de a gota voltar para a seção atual, para não ir e vir entre dois itens. */
const RETURN_DELAY_MS = 180;

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

export function Header({ theme, toggleTheme }: HeaderProps) {
  const { active, goTo } = useActiveSection(sectionIds);
  const [pointed, setPointed] = useState<number | null>(null);
  const returnTimer = useRef(0);
  const { listRef, dropRef } = useLiquidDrop(pointed ?? active);
  const isLight = theme === "light";
  const toggleLabel = isLight ? "Ativar modo escuro" : "Ativar modo claro";

  const pointAt = (index: number | null) => {
    window.clearTimeout(returnTimer.current);
    if (index !== null) setPointed(index);
    else returnTimer.current = window.setTimeout(() => setPointed(null), RETURN_DELAY_MS);
  };

  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="José Luiz Neto — início">
          NM<span>.</span>
        </a>
        <div className="menu-wrap">
          <ul
            ref={listRef}
            className="menu"
            onPointerLeave={() => pointAt(null)}
            onBlur={() => pointAt(null)}
          >
            {menuItems.map(({ id, label }, index) => (
              <li key={id}>
                <a
                  className="menu-link"
                  href={`#${id}`}
                  aria-current={index === active ? "true" : undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") pointAt(index);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) pointAt(index);
                  }}
                  onClick={() => goTo(index)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {/* Cópia colorida do menu, recortada no formato da gota: o texto muda de cor junto com ela. */}
          <div className="menu-ink" aria-hidden="true">
            <div ref={dropRef} className="menu-drop">
              {menuItems.map(({ id, label }) => (
                <span key={id} className="menu-link">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          className="theme-toggle"
          type="button"
          aria-label={toggleLabel}
          aria-pressed={isLight}
          title={toggleLabel}
          onClick={toggleTheme}
        >
          <span className="theme-icon theme-icon-sun" aria-hidden="true" />
          <span className="theme-icon theme-icon-moon" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
