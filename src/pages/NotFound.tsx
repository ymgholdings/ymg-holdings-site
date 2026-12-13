import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return <section className="not-found"><div><span className="eyebrow">404 · Page not found</span><h1>This page is outside the group.</h1><p>The address may have changed, or the page may never have existed. Return home or explore the operating companies.</p><div className="button-row"><Link className="button button-navy" to="/"><ArrowLeft aria-hidden="true" /> Return home</Link><Link className="text-link" to="/companies">Explore the companies</Link></div></div></section>;
}
