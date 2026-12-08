import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";

export function Footer() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={ref} className={cx("site-footer", revealClassName)}>
      <p>© {currentYear} José Luiz Neto</p>
      <a
        className="back-to-top"
        href="#inicio"
        aria-label="Voltar ao início"
        title="Voltar ao início"
      >
        <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
