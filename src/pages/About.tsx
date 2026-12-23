import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About YMG Holdings"
        title={<>Founder-led.<br /><em>Service-minded.</em></>}
        intro="YMG Holdings Limited Co is a parent company built to introduce its founder, present its operating businesses clearly, and provide a trusted front door for group-level relationships."
        aside={<div className="about-mark"><img src="/images/ymg-stacked-navy.svg" alt="YMG Holdings Limited Co" /></div>}
      />

      <section className="section founder-section">
        <div className="shell founder-grid">
          <div className="founder-heading"><span className="eyebrow">The founder</span><h2>A veteran-owned group with a direct line to its leadership.</h2></div>
          <div className="founder-copy">
            <p className="lead">YMG is led by its founder, Alan K. Yarborough, a service-disabled veteran, and brings four operating companies into one coherent group.</p>
            <p>The leadership approach is straightforward: set a clear direction, take responsibility seriously, build useful enterprises, and keep the door open to relationships grounded in substance. YMG exists to make that structure visible without putting a holding-company layer between people and the operating businesses themselves.</p>
            <p>Selected subcontracting, investment, and partnership conversations can begin directly with YMG. Detailed service, product, and customer inquiries are routed to the appropriate operating company.</p>
            <Link className="text-link" to="/contact">Contact the holding company <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="values-band">
        <div className="shell values-grid">
          <article><span>01</span><h2>Responsibility</h2><p>Clear ownership of decisions, commitments, and the work that follows.</p></article>
          <article><span>02</span><h2>Substance</h2><p>Useful capabilities and credible outcomes before inflated claims or empty scale.</p></article>
          <article><span>03</span><h2>Stewardship</h2><p>A long-term view of each company, its relationships, and its reputation.</p></article>
          <article><span>04</span><h2>Integrity</h2><p>Ambition held to ethical, lawful, and verifiable standards of conduct.</p></article>
        </div>
      </section>

      <section className="section leadership-model">
        <div className="shell about-model-grid">
          <div className="about-model-sticky"><span className="eyebrow">A deliberately clear structure</span><h2>The parent introduces. The companies operate.</h2><p>YMG’s website is intentionally concise. It explains the group and opens the right conversations; it does not duplicate each operating company’s website.</p></div>
          <div className="about-model-rows">
            <article><span>Parent company</span><h3>YMG Holdings</h3><p>Presents the founder and operating group, and receives group-level partnership, investment, and subcontracting inquiries.</p><Link to="/companies">Meet the operating companies <ArrowRight aria-hidden="true" /></Link></article>
            <article><span>Operating businesses</span><h3>Four distinct companies</h3><p>Knightsbridge, ExNovo, Allotrope, and Aero retain their own identities, work, and operating focus.</p><Link to="/companies">Explore their roles <ArrowRight aria-hidden="true" /></Link></article>
            <article><span>Products & applications</span><h3>Managed where they belong</h3><p>Brightline Guides, KnowMe.digital, Tap, and future applications sit within Knightsbridge’s operating portfolio.</p><Link to="/companies#products">See the product structure <ArrowRight aria-hidden="true" /></Link></article>
          </div>
        </div>
      </section>

      <section className="ownership-clarification">
        <div className="shell ownership-clarification-grid">
          <ShieldCheck aria-hidden="true" />
          <div><span className="eyebrow">Service-Disabled Veteran-Owned</span><h2>An ownership statement, made precisely.</h2></div>
          <div><p>YMG Holdings and its operating companies identify as Service-Disabled Veteran-Owned Businesses. That statement describes ownership; it is not presented here as a claim of SBA certification or a guarantee of eligibility for any particular procurement.</p><Link className="text-link" to="/contact?topic=SDVOB%20subcontracting">Begin a subcontracting inquiry <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      <CallToAction eyebrow="A direct introduction" title="Good relationships start with a clear reason to talk." text="Tell us whether you are exploring subcontracting, investment, partnership, or an introduction to an operating company." secondaryLabel="Explore the group" />
    </>
  );
}
