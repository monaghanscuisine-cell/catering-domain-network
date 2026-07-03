import { Send } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { normalizeLead, submitLead, validateLead } from "../lib/lead.js";
import { useSite } from "../site-context.jsx";

/**
 * The short-path quote form on every landing page. Submissions normalize
 * into the same shared lead payload the menu builder emits.
 */
export default function QuoteForm({ extras }) {
  const site = useSite();
  const navigate = useNavigate();
  const location = useLocation();
  const [fields, setFields] = useState({
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    eventType: site.eventTypes[0],
    eventDate: "",
    guestCount: "",
    eventArea: site.builderOverrides?.areaDefault || site.serviceAreas[0],
    notes: "",
  });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const update = (key) => (event) => setFields((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const lead = normalizeLead({
      site,
      sourcePath: location.pathname,
      sourceCampaign: readCampaign(),
      ...fields,
      ...extras,
    });
    const problems = validateLead(lead);
    if (problems.length) {
      setError(problems.join(" "));
      return;
    }
    setError("");
    setSending(true);
    try {
      const result = await submitLead(lead);
      navigate("/thank-you", { state: { lead, method: result.method } });
    } catch {
      setError(
        `Something went wrong sending your request. Please email us directly at ${site.contact.email}.`,
      );
      setSending(false);
    }
  };

  return (
    <section className="quote-form-section section-pad" id="quote">
      <div className="section-heading">
        <p className="overline">Get in touch</p>
        <h2>{site.quoteForm.heading}</h2>
        <p>{site.quoteForm.sub}</p>
      </div>
      <form className="quote-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label>
            Your name *
            <input type="text" value={fields.contactName} onChange={update("contactName")} autoComplete="name" required />
          </label>
          <label>
            Email *
            <input type="email" value={fields.contactEmail} onChange={update("contactEmail")} autoComplete="email" required />
          </label>
          <label>
            Phone
            <input type="tel" value={fields.contactPhone} onChange={update("contactPhone")} autoComplete="tel" />
          </label>
          <label>
            Event type
            <select value={fields.eventType} onChange={update("eventType")}>
              {site.eventTypes.map((type) => (
                <option value={type} key={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          <label>
            Event date
            <input type="date" value={fields.eventDate} onChange={update("eventDate")} />
          </label>
          <label>
            Guest count
            <input type="number" min="1" value={fields.guestCount} onChange={update("guestCount")} />
          </label>
          <label>
            Event area
            <select value={fields.eventArea} onChange={update("eventArea")}>
              {site.serviceAreas.map((area) => (
                <option value={area} key={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Tell us about the event
          <textarea value={fields.notes} onChange={update("notes")} rows={4} />
        </label>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button className="button primary" type="submit" disabled={sending}>
          {sending ? "Sending…" : site.quoteForm.submitLabel} <Send size={17} />
        </button>
        <p className="form-note">
          We reply personally — no automated follow-ups, no spam, and your details never leave our kitchen.
        </p>
      </form>
    </section>
  );
}

function readCampaign() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("utm_campaign") || "";
}
