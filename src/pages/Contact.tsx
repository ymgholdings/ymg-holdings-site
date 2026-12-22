import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, LockKeyhole } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import PageHero from "@/components/PageHero";
import { trpc } from "@/lib/trpc";

type Topic = "SDVOB subcontracting" | "Investment discussion" | "Partnership" | "General inquiry";
const topics: Topic[] = ["SDVOB subcontracting", "Investment discussion", "Partnership", "General inquiry"];

export default function Contact() {
  const [params] = useSearchParams();
  const requested = params.get("topic") as Topic;
  const requestedTopic = topics.includes(requested) ? requested : "General inquiry";
  const [topic, setTopic] = useState<Topic>(requestedTopic);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const enquiry = trpc.holding.enquiry.useMutation();

  const [lastRequestedTopic, setLastRequestedTopic] = useState(requestedTopic);
  if (lastRequestedTopic !== requestedTopic) {
    setLastRequestedTopic(requestedTopic);
    setTopic(requestedTopic);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!consent) { setError("Please confirm that we may use these details to respond to your inquiry."); return; }
    try {
      const result = await enquiry.mutateAsync({ topic, name, email, organization, message, consent: true, website });
      setReference(result.reference);
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your inquiry could not be sent. Please try again.");
    }
  }

  function reset() {
    setReference(""); setName(""); setEmail(""); setOrganization(""); setMessage(""); setConsent(false); setError(""); setTopic(requestedTopic);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact YMG Holdings"
        title={<>A secure start to the <em>right conversation.</em></>}
        intro="Use this form for preliminary SDVOB subcontracting, investment, partnership, and general group inquiries. Your message will be validated, recorded, and given a unique reference."
        aside={<div className="secure-hero-note"><LockKeyhole aria-hidden="true" /><strong>Initial inquiries only.</strong><p>No attachments are accepted. Please keep your first message concise and non-confidential.</p><span>Server-validated · Rate-limited · Reference provided</span></div>}
        dark
      />

      <section className="section contact-section">
        <div className="shell contact-grid">
          <aside className="contact-aside">
            <span className="eyebrow">Choose the right route</span>
            <h2>What brings you to YMG?</h2>
            <div className="contact-route"><span>01</span><h3>SDVOB subcontracting</h3><p>For prime contractors and organizations exploring subcontractor relationships. Include available scope, timing, location, and initial requirements.</p><Link className="text-link" to="/contact?topic=SDVOB%20subcontracting#contact-form">Select subcontracting <ArrowRight aria-hidden="true" /></Link></div>
            <div className="contact-route"><span>02</span><h3>Investment discussions</h3><p>Begin with a concise, non-confidential introduction. Do not send offering documents, financial records, or sensitive deal materials through this form.</p><Link className="text-link" to="/contact?topic=Investment%20discussion#contact-form">Select investment <ArrowRight aria-hidden="true" /></Link></div>
            <div className="contact-route"><span>03</span><h3>Partnerships</h3><p>Introduce your organization, the proposed fit, and the next conversation you would like to have.</p><Link className="text-link" to="/contact?topic=Partnership#contact-form">Select partnership <ArrowRight aria-hidden="true" /></Link></div>
            <p className="fine-print">Do not include classified, export-controlled, unlawfully obtained, third-party confidential, or sensitive investment material. This website is not a secure document-data-room service.</p><p className="fine-print">Prefer to talk it through? Call <a href="tel:+18668925545">866-892-5545</a>.</p>
          </aside>

          <div className="form-panel" id="contact-form">
            {reference ? (
              <div className="form-success" role="status">
                <CheckCircle2 aria-hidden="true" />
                <span className="eyebrow">Inquiry received</span>
                <h2>Thank you, {name.split(" ")[0]}.</h2>
                <p>Your inquiry has been recorded. Keep this reference for your records:</p>
                <strong>{reference}</strong>
                <p className="fine-print">A copy of this reference has not been emailed automatically. Please save it now.</p>
                <button className="button button-navy" type="button" onClick={reset}>Send another inquiry</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="form-heading"><span className="eyebrow">Holding-company inquiry</span><h2>Tell us what you have in mind.</h2><p>Required fields are marked with an asterisk.</p></div>
                <div className="form-grid two-columns">
                  <label><span>Your name *</span><input required minLength={2} maxLength={160} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                  <label><span>Email address *</span><input required type="email" maxLength={320} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                  <label><span>Inquiry type *</span><select required value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>{topics.map((item) => <option key={item}>{item}</option>)}</select></label>
                  <label><span>Organization <small>Optional</small></span><input maxLength={240} autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} /></label>
                </div>
                <label><span>Your message *</span><textarea required minLength={20} maxLength={5000} rows={7} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A concise, non-confidential introduction with enough context to route your inquiry." /><small className="character-count">{message.length} / 5,000</small></label>
                <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
                <label className="checkbox-label"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>I agree that YMG Holdings may use these details to review, route, and respond to my inquiry. See the <Link to="/privacy">privacy notice</Link>. *</span></label>
                {error && <div className="form-error" role="alert"><AlertCircle aria-hidden="true" /><span>{error}</span></div>}
                <button className="button button-navy form-submit" type="submit" disabled={enquiry.isPending}>{enquiry.isPending ? <><Loader2 className="spin" aria-hidden="true" /> Sending inquiry…</> : <>Send secure inquiry <ArrowRight aria-hidden="true" /></>}</button>
                <p className="upload-note"><LockKeyhole aria-hidden="true" /> Your entries stay in the form if the service is temporarily unavailable.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
