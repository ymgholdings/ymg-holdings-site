import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  aside?: ReactNode;
  dark?: boolean;
};

export default function PageHero({ eyebrow, title, intro, aside, dark = false }: PageHeroProps) {
  return (
    <section className={`page-hero ${dark ? "page-hero-dark" : ""}`}>
      <div className="shell page-hero-grid">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {aside && <div className="page-hero-aside">{aside}</div>}
      </div>
    </section>
  );
}
