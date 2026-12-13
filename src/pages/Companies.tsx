import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";
import { companies, products } from "@/data/companies";

export default function Companies() {
  return (
    <>
      <PageHero
        eyebrow="The operating group"
        title={<>Four companies.<br /><em>Distinct missions.</em></>}
        intro="YMG Holdings is the parent company. Knightsbridge, ExNovo, Allotrope, and Aero are its operating companies, each presented here with a clear role and a direct route for the right conversation."
        aside={<div className="hero-stat"><strong>04</strong><span>Operating companies<br />One parent company</span></div>}
      />

      <section className="section companies-section">
        <div className="shell company-ledger">
          {companies.map((company) => (
            <article className="company-entry" id={company.id} key={company.id}>
              <div className="company-entry-index"><span>{company.number}</span><small>YMG operating company</small></div>
              <div className="company-entry-main">
                <div className={`company-typemark company-typemark-${company.id}`} aria-label={company.name}>
                  <strong>{company.shortName}</strong>
                  {company.id === "knightsbridge" && <span>Publishers</span>}
                  {company.id === "exnovo" && <span>Solutions Ltd Co.</span>}
                  {company.id === "allotrope" && <span>Sciences Ltd Co.</span>}
                  {company.id === "aero" && <span>Contractors Limited</span>}
                </div>
                <p className="company-descriptor">{company.descriptor}</p>
                <p className="company-description">{company.description}</p>
                <ul className="company-focus" aria-label={`${company.shortName} focus areas`}>
                  {company.focus.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="company-entry-action">
                  {company.url ? (
                    <a className="text-link" href={company.url} target="_blank" rel="noreferrer">Visit {company.shortName} <ExternalLink aria-hidden="true" /></a>
                  ) : (
                    <Link className="text-link" to="/contact">Enquire through YMG <ArrowRight aria-hidden="true" /></Link>
                  )}
                  {company.status && <small>{company.status}</small>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-structure" id="products">
        <div className="shell portfolio-structure-grid">
          <div className="portfolio-structure-copy">
            <span className="eyebrow">Group architecture</span>
            <h2>Products belong inside the operating companies.</h2>
            <p>Applications and publishing-led products are managed through Knightsbridge. They are part of its operating portfolio, rather than separate subsidiaries of YMG.</p>
            <a className="text-link text-link-light" href="https://knightsbridge.press/" target="_blank" rel="noreferrer">Visit Knightsbridge Publishers <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="portfolio-product-list">
            <div className="portfolio-parent"><span>Operating company</span><strong>Knightsbridge Publishers</strong></div>
            {products.map((product) => (
              <div className="portfolio-product" key={product.name}>
                <div><strong>{product.name}</strong><p>{product.description}</p></div>
                {product.url ? <a href={product.url} target="_blank" rel="noreferrer" aria-label={`Visit ${product.name} (opens in a new tab)`}><ExternalLink aria-hidden="true" /></a> : <small>In development</small>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section procurement-note">
        <div className="shell split-heading">
          <div><span className="eyebrow">Working with the group</span><h2>Start with the outcome.<br />We will route the enquiry.</h2></div>
          <div><p>For SDVOB subcontracting, include the relevant scope, timing, location, and any initial eligibility requirements you are able to share. For investment or partnership discussions, begin with a concise, non-confidential introduction.</p><Link className="text-link" to="/contact">Choose an enquiry route <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      <CallToAction eyebrow="One group, one front door" title="Find the right company for the conversation." />
    </>
  );
}
