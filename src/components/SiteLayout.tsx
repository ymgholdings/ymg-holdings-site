import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Menu, ShieldCheck, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { companies } from "@/data/companies";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/companies", label: "Companies" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const pageTitles: Record<string, string> = {
  "/": "YMG Holdings | Enterprise with a sense of duty",
  "/companies": "Operating Companies | YMG Holdings",
  "/about": "About | YMG Holdings",
  "/contact": "Contact | YMG Holdings",
  "/privacy": "Privacy | YMG Holdings",
};

export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    document.title = pageTitles[location.pathname] || "Page Not Found | YMG Holdings";
    if (location.hash) {
      requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeButton.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);

  return (
    <div className="site-root">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="topline">
        <div className="shell topline-inner">
          <span><ShieldCheck aria-hidden="true" /> Service-Disabled Veteran-Owned</span>
          <Link to="/about">Founder-led holding company <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" to="/" aria-label="YMG Holdings home">
            <img src="/images/ymg-wordmark-navy.svg" alt="YMG Holdings Limited Co" />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.end}>{item.label}</NavLink>)}
          </nav>
          <Link className="button button-navy button-small header-submit" to="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link>
          <button className="menu-button" type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open menu"><Menu aria-hidden="true" /></button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="mobile-menu-top">
            <img src="/images/ymg-wordmark-ivory.svg" alt="YMG Holdings" />
            <button ref={closeButton} type="button" onClick={() => setOpen(false)} aria-label="Close menu"><X aria-hidden="true" /></button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>{item.label}</NavLink>)}
          </nav>
          <p>Service-Disabled<br />Veteran-Owned.</p>
          <span>Enterprise with a sense of duty.</span>
        </div>
      )}

      <main id="main-content" tabIndex={-1}><Outlet /></main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="YMG Holdings home"><img src="/images/ymg-wordmark-ivory.svg" alt="YMG Holdings Limited Co" /></Link>
            <p>A founder-led parent company introducing a connected group of operating businesses.</p>
            <span><ShieldCheck aria-hidden="true" /> Service-Disabled Veteran-Owned Businesses</span>
          </div>
          <div className="footer-column"><h2>Group</h2><Link to="/companies">Operating companies</Link><Link to="/about">About YMG</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link></div>
          <div className="footer-column"><h2>Companies</h2>{companies.map((company) => <Link key={company.id} to={`/companies#${company.id}`}>{company.shortName}</Link>)}</div>
          <div className="footer-column"><h2>Products</h2><a href="https://www.brightlineguides.com/" target="_blank" rel="noreferrer">Brightline Guides <ExternalLink aria-hidden="true" /></a><a href="https://www.knowme.digital/" target="_blank" rel="noreferrer">KnowMe.digital <ExternalLink aria-hidden="true" /></a><span>Managed by Knightsbridge</span></div>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} YMG Holdings Limited Co. All rights reserved.</span><span>Ownership · Stewardship · Enterprise</span></div>
      </footer>
    </div>
  );
}
