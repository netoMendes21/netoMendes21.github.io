import type { Theme } from "../hooks/useTheme.ts";

const menuItems = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

export function Header({ theme, toggleTheme }: HeaderProps) {
  const isLight = theme === "light";
  const toggleLabel = isLight ? "Ativar modo escuro" : "Ativar modo claro";

  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="José Luiz Neto — início">
          NM<span>.</span>
        </a>
        <ul className="menu">
          {menuItems.map(({ href, label }) => (
            <li key={href}>
              <a className="menu-link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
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
