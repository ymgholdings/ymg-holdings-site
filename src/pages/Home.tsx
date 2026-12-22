import { ArrowRight, ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import CallToAction from "@/components/CallToAction";
import { companies, products } from "@/data/companies";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="hero-brand-panel">
            <div className="hero-brand-inner">
              <span className="hero-panel-index">YMG / 01</span>
              <div className="hero-wordmark"><img src="/images/ymg-wordmark-ivory.svg" alt="YMG Holdings Limited Co" /></div>
              <div className="hero-brand-caption"><span>Parent company</span><span>Operating group</span></div>
            </div>
            <div className="hero-watermark" aria-hidden="true">YMG</div>
          </div>
          <div className="hero-mission-panel">
            <div className="hero-mission-inner">
              <span className="eyebrow">An independent holding company</span>
              <h1>Enterprise with a <em>sense of duty.</em></h1>
              <p>YMG Holdings introduces a founder-led group of Service-Disabled Veteran-Owned Businesses working across publishing, applied solutions, scientific research, and other operating activities.</p>
              <div className="button-row">
                <Link className="button button-navy" to="/companies">Explore the companies <ArrowRight aria-hidden="true" /></Link>
                <Link className="text-link" to="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="shell hero-proof">
          <span>Founder-led</span><span>Service-Disabled Veteran-Owned</span><span>Built for responsible growth</span>
        </div>
      </section>

      <section className="section group-intro">
        <div className="shell manifesto-grid">
          <div><span className="eyebrow">The holding company</span><h2>Distinct missions.<br />Shared standards.</h2></div>
          <div className="manifesto-copy">
            <p className="lead">YMG is the parent company and a single point of entry to four operating businesses. Each company has its own work; the group shares a commitment to disciplined execution, responsible enterprise, and useful outcomes.</p>
            <p>This site introduces the people and structure behind the group. For operating-company services, product support, and detailed capabilities, the relevant company remains the right destination.</p>
            <Link className="text-link" to="/about">About our leadership approach <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section home-companies">
        <div className="shell section-heading split-heading">
          <div><span className="eyebrow">The operating group</span><h2>Four companies.<br />One point of entry.</h2></div>
          <p>Explore each company’s role and the right destination for detailed capabilities, services, and inquiries.</p>
        </div>
        <div className="shell company-index">
          {companies.map((company) => (
            <Link className="company-index-row" to={`/companies#${company.id}`} key={company.id}>
              <span className="company-index-number">{company.number}</span>
              <span className="company-index-name">{company.name}</span>
              <span className="company-index-descriptor">{company.descriptor}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="ownership-band">
        <div className="shell ownership-grid">
          <div className="ownership-monogram" aria-hidden="true"><ShieldCheck /><span>SDVOB</span></div>
          <div className="ownership-copy">
            <span className="eyebrow">Ownership is part of our identity</span>
            <h2>Service-Disabled<br />Veteran-Owned Businesses.</h2>
            <p>YMG Holdings and its operating companies are Service-Disabled Veteran-Owned Businesses. We welcome preliminary conversations with prime contractors and organizations seeking qualified subcontracting relationships.</p>
            <Link className="button button-outline-light" to="/contact?topic=SDVOB%20subcontracting">Discuss subcontracting <ArrowRight aria-hidden="true" /></Link>
            <small>Ownership statements do not, by themselves, represent a specific government certification or procurement eligibility determination.</small>
          </div>
        </div>
      </section>

      <section className="section group-products">
        <div className="shell section-heading split-heading">
          <div><span className="eyebrow">Within Knightsbridge</span><h2>Products with<br />a clear home.</h2></div>
          <p>Brightline Guides, KnowMe.digital, Tap, and future applications are managed within Knightsbridge—not presented as separate YMG subsidiaries.</p>
        </div>
        <div className="shell product-ledger">
          {products.map((product, index) => (
            <article key={product.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{product.name}</h3><p>{product.description}</p></div>
              {product.url ? <a href={product.url} target="_blank" rel="noreferrer" aria-label={`Visit ${product.name} (opens in a new tab)`}><ExternalLink aria-hidden="true" /></a> : <small>In development</small>}
            </article>
          ))}
        </div>
        <div className="shell products-link"><Link className="text-link" to="/companies#products">How the group is organized <ArrowRight aria-hidden="true" /></Link></div>
      </section>

      <CallToAction />
    </>
  );
}
