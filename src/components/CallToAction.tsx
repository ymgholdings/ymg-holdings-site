import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

type CallToActionProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export default function CallToAction({
  eyebrow = "Group enquiries",
  title = "Bring the right conversation to the table.",
  text = "For SDVOB subcontracting, investment discussions, partnerships, or an introduction to one of our operating companies, begin with YMG.",
  primaryLabel = "Contact YMG",
  primaryTo = "/contact",
  secondaryLabel = "Meet the companies",
  secondaryTo = "/companies",
}: CallToActionProps) {
  return (
    <section className="closing-cta">
      <div className="shell closing-cta-grid">
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <div className="closing-cta-action">
          <p>{text}</p>
          <div className="button-row">
            <Link className="button button-gold" to={primaryTo}>{primaryLabel} <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link text-link-light" to={secondaryTo}>{secondaryLabel} <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
