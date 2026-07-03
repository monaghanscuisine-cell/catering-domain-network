import { CalendarCheck, Check, ChevronDown, MapPin, Printer, Send, Utensils } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getBuilder } from "../config/builders/index.js";
import { normalizeLead, submitLead, validateLead } from "../lib/lead.js";
import { useSite } from "../site-context.jsx";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * The shared menu-builder engine. Every vertical gets its own feel purely
 * through builder config (sections, packages, limits, copy, estimate rules)
 * and site overrides — one engine, six variants, ten sites.
 */
export default function MenuBuilder() {
  const site = useSite();
  const navigate = useNavigate();
  const location = useLocation();
  const builder = getBuilder(site.builderId);
  const defaults = { ...builder.defaults, ...(site.builderOverrides?.defaults ?? {}) };

  const [packageId, setPackageId] = useState(defaults.packageId ?? builder.packages[0].id);
  const [guests, setGuests] = useState(builder.guestDefault);
  const [area, setArea] = useState(site.builderOverrides?.areaDefault || site.serviceAreas[0]);
  const [eventType, setEventType] = useState(defaults.eventType ?? site.eventTypes[0]);
  const [eventDate, setEventDate] = useState("");
  const [selected, setSelected] = useState(() => initialSelections(builder, defaults));
  const [dietary, setDietary] = useState(defaults.dietary ?? []);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState({ contactName: "", contactEmail: "", contactPhone: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const activePackage = builder.packages.find((pack) => pack.id === packageId) ?? builder.packages[0];
  const guestCount = Math.max(Number(guests) || activePackage.minimum, activePackage.minimum);
  const addOnSections = builder.sections.filter((section) => section.addOn);
  const addOnCount = addOnSections.reduce((sum, section) => sum + (selected[section.id]?.length ?? 0), 0);
  const estimate = guestCount * activePackage.price + addOnCount * (builder.addOnPrice || 0);

  const selectedCount = useMemo(
    () => Object.values(selected).reduce((sum, values) => sum + values.length, 0),
    [selected],
  );

  const toggleItem = (sectionId, item, limit) => {
    setSelected((current) => {
      const values = current[sectionId] ?? [];
      if (values.includes(item)) {
        return { ...current, [sectionId]: values.filter((value) => value !== item) };
      }
      if (values.length >= limit) {
        return { ...current, [sectionId]: [...values.slice(1), item] };
      }
      return { ...current, [sectionId]: [...values, item] };
    });
  };

  const toggleDietary = (item) => {
    setDietary((current) =>
      current.includes(item) ? current.filter((value) => value !== item) : [...current, item],
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const barInterest = addOnSections
      .flatMap((section) => selected[section.id] ?? [])
      .join(", ");
    const lead = normalizeLead({
      site,
      sourcePath: location.pathname,
      sourceCampaign: readCampaign(),
      ...contact,
      eventType,
      eventDate,
      guestCount,
      eventArea: area,
      menuPackage: activePackage.name,
      menuSelections: selected,
      dietaryNotes: dietary,
      barInterest,
      estimate: builder.estimateMode === "hidden" ? "" : money.format(estimate),
      notes,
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
      setError(`Something went wrong. Please email us directly at ${site.contact.email}.`);
      setSending(false);
    }
  };

  return (
    <main className="builder-page">
      <section className="builder-hero section-pad">
        <div>
          <p className="overline">{builder.name}</p>
          <h1>{builder.heading}</h1>
          <p>{builder.intro}</p>
        </div>
        <div className="builder-stat">
          <strong>{selectedCount}</strong>
          <span>menu choices selected</span>
        </div>
      </section>

      <form className="builder-layout section-pad" onSubmit={handleSubmit} noValidate>
        <div className="builder-controls">
          <div className="control-panel">
            <h2>Event Basics</h2>
            <label>
              Package
              <span className="select-wrap">
                <select value={packageId} onChange={(event) => setPackageId(event.target.value)}>
                  {builder.packages.map((pack) => (
                    <option value={pack.id} key={pack.id}>
                      {pack.name} — ${pack.price}/guest
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} />
              </span>
            </label>
            <div className="two-column-fields">
              <label>
                Guest count
                <input
                  type="number"
                  min={activePackage.minimum}
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                />
              </label>
              <label>
                Event area
                <span className="select-wrap">
                  <select value={area} onChange={(event) => setArea(event.target.value)}>
                    {site.serviceAreas.map((entry) => (
                      <option value={entry} key={entry}>
                        {entry}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} />
                </span>
              </label>
            </div>
            <div className="two-column-fields">
              <label>
                Event type
                <span className="select-wrap">
                  <select value={eventType} onChange={(event) => setEventType(event.target.value)}>
                    {site.eventTypes.map((type) => (
                      <option value={type} key={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} />
                </span>
              </label>
              <label>
                Event date
                <input type="date" value={eventDate} onChange={(event) => setEventDate(event.target.value)} />
              </label>
            </div>
            <p className="panel-note">{activePackage.note}</p>
          </div>

          {builder.sections.map((section) => (
            <div className="control-panel" key={section.id}>
              <div className="panel-heading">
                <h2>{section.title}</h2>
                <span>
                  Choose up to {section.limit}
                  {section.addOn ? " · optional add-on" : ""}
                </span>
              </div>
              <div className="choice-grid">
                {section.items.map((item) => {
                  const isSelected = selected[section.id]?.includes(item);
                  return (
                    <button
                      className={isSelected ? "choice selected" : "choice"}
                      type="button"
                      key={item}
                      onClick={() => toggleItem(section.id, item, section.limit)}
                    >
                      <span>{isSelected ? <Check size={15} /> : null}</span>
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="control-panel">
            <h2>Dietary & Event Notes</h2>
            <div className="choice-grid compact">
              {builder.dietaryOptions.map((item) => (
                <button
                  className={dietary.includes(item) ? "choice selected" : "choice"}
                  type="button"
                  key={item}
                  onClick={() => toggleDietary(item)}
                >
                  <span>{dietary.includes(item) ? <Check size={15} /> : null}</span>
                  {item}
                </button>
              ))}
            </div>
            <label>
              Event notes
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={builder.notesPlaceholder}
                rows={3}
              />
            </label>
          </div>

          <div className="control-panel contact-panel">
            <h2>Where should the quote go?</h2>
            <div className="two-column-fields">
              <label>
                Your name *
                <input
                  type="text"
                  value={contact.contactName}
                  onChange={(event) => setContact({ ...contact, contactName: event.target.value })}
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                Email *
                <input
                  type="email"
                  value={contact.contactEmail}
                  onChange={(event) => setContact({ ...contact, contactEmail: event.target.value })}
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label>
              Phone
              <input
                type="tel"
                value={contact.contactPhone}
                onChange={(event) => setContact({ ...contact, contactPhone: event.target.value })}
                autoComplete="tel"
              />
            </label>
            {error ? <p className="form-error" role="alert">{error}</p> : null}
            <button className="button primary" type="submit" disabled={sending}>
              {sending ? "Sending…" : builder.submitLabel} <Send size={17} />
            </button>
            <p className="form-note">
              Sends your menu and details to our kitchen — a real person replies, usually within one to two
              business days. Nothing is booked or charged.
            </p>
          </div>
        </div>

        <aside className="menu-card-wrap" aria-label="Menu preview">
          <MenuCard
            site={site}
            builder={builder}
            activePackage={activePackage}
            guestCount={guestCount}
            area={area}
            selected={selected}
            dietary={dietary}
            notes={notes}
            estimate={estimate}
          />
        </aside>
      </form>
    </main>
  );
}

function MenuCard({ site, builder, activePackage, guestCount, area, selected, dietary, notes, estimate }) {
  return (
    <div className="sticky-card">
      <div className="quote-summary">
        <div>
          <p className="overline">Planning estimate</p>
          <strong>{builder.estimateMode === "hidden" ? "Quoted personally" : money.format(estimate)}</strong>
          <span>
            {guestCount} guests · {activePackage.name}
          </span>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={() => window.print()}
          aria-label="Print menu preview"
        >
          <Printer size={20} />
        </button>
      </div>

      <article className="print-menu-card" id="print-menu-card">
        <div className="menu-card-top">
          <span>{site.brand.name}</span>
          <h2>{activePackage.name}</h2>
          <p>
            <MapPin size={15} /> {area} · {guestCount} guests
          </p>
        </div>

        {builder.sections.map((section) => (
          <section className="preview-section" key={section.id}>
            <h3>{section.title}</h3>
            {selected[section.id]?.length ? (
              selected[section.id].map((item) => <p key={item}>{item}</p>)
            ) : (
              <p className="muted">{section.addOn ? "Optional add-on" : `Select ${section.title.toLowerCase()}`}</p>
            )}
          </section>
        ))}

        <div className="menu-card-details">
          <p>
            <Utensils size={15} /> {dietary.length ? dietary.join(" · ") : "Dietary notes to confirm"}
          </p>
          <p>
            <CalendarCheck size={15} /> {notes || "Timeline and venue notes to confirm."}
          </p>
        </div>
      </article>
      <p className="estimate-note">{builder.estimateDisclaimer}</p>
    </div>
  );
}

function initialSelections(builder, defaults) {
  const selections = {};
  for (const section of builder.sections) {
    selections[section.id] = [...(defaults.selected?.[section.id] ?? [])];
  }
  return selections;
}

function readCampaign() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("utm_campaign") || "";
}
