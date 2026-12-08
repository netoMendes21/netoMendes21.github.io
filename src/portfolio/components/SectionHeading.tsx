import { useScrollReveal } from "../hooks/useScrollReveal.ts";
import { cx } from "../utils/cx.ts";

interface SectionHeadingProps {
  id: string;
  title: string;
  eyebrow?: string;
  intro?: string;
}

export function SectionHeading({ id, title, eyebrow, intro }: SectionHeadingProps) {
  const { ref, revealClassName } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={cx("section-heading", revealClassName)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
