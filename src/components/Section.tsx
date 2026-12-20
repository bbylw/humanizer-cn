import type { ReactNode } from "react";

export function SectionHead({
  id,
  no,
  eyebrow,
  title,
  lede,
}: {
  id: string;
  no?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <header className="section-head">
      <p className="chapter">
        {no && <span className="chapter-no">{no}</span>}
        <span>{eyebrow}</span>
      </p>
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
    </header>
  );
}