import { Link } from "react-router";
import PageHero from "@/components/PageHero";

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy & enquiry security" title={<>A clear account of <em>your information.</em></>} intro="This notice explains the information handled by the YMG Holdings website and the safeguards applied to preliminary business enquiries." />
      <section className="section legal-section">
        <div className="shell legal-grid">
          <aside><span>Last updated</span><strong>December 2026</strong><nav aria-label="On this page"><a href="#information">Information we collect</a><a href="#use">How we use it</a><a href="#storage">Storage & security</a><a href="#retention">Retention & requests</a><a href="#external">External websites</a></nav></aside>
          <div className="legal-copy">
            <section id="information"><h2>Information we collect</h2><p>When you send an enquiry, we collect the name, email address, organization, enquiry type, message, and submission time you provide. The form does not accept attachments.</p><p>Please provide only information relevant to an initial business conversation. Do not include sensitive personal information about other people, classified or export-controlled material, third-party confidential information, or sensitive investment documents.</p></section>
            <section id="use"><h2>How we use information</h2><p>Enquiry information is used to review, route, and respond to subcontracting, investment, partnership, and general messages. Where appropriate, the contents may be shared with the relevant YMG operating company so that your enquiry can be handled.</p><p>Sending an enquiry does not create a subcontract, investment relationship, partnership, confidentiality agreement, or other contractual commitment. Any such arrangement requires a separate written agreement.</p></section>
            <section id="storage"><h2>Storage & security</h2><p>Contact records are stored in the website’s holding-company database. The public form uses server-side validation, a bot-deterrent field, and rate limiting. The website provides no public endpoint for listing, downloading, changing, or deleting stored enquiries.</p><p>No internet service can promise absolute security. Keep initial messages concise and non-confidential. Sensitive documents should be exchanged only through a separately agreed, appropriate channel.</p></section>
            <section id="retention"><h2>Retention & your requests</h2><p>Information may be retained as needed for enquiry handling, relationship administration, dispute handling, legal obligations, security, and legitimate group operations.</p><p>You may request access, correction, or deletion of your website enquiry information by using the <Link to="/contact?topic=General%20enquiry">contact form</Link> and selecting General enquiry. Include your YMG reference where available. The website does not automatically email a receipt, so save the reference shown after a successful submission.</p></section>
            <section id="external"><h2>Cookies & external websites</h2><p>This base website does not use advertising cookies or third-party analytics trackers. Links to Knightsbridge Publishers, ExNovo Solutions, Brightline Guides, KnowMe.digital, and other external websites take you to services with their own privacy practices and terms.</p><p>Questions about this notice can be raised through our <Link to="/contact">contact page</Link>.</p></section>
          </div>
        </div>
      </section>
    </>
  );
}
