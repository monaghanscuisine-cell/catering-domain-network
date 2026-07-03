import { DEFAULT_LEAD_EMAIL, LEAD_ENDPOINT, LEAD_TO_EMAIL } from "./env.js";

export { DEFAULT_LEAD_EMAIL };

export const LEAD_CONCEPTS = [
  "brand",
  "wedding",
  "taco",
  "barbecue",
  "brazilian-barbecue",
  "mobile-bar",
];

/**
 * Normalize any quote-form or menu-builder submission into the shared
 * CateringLead payload. Every site in the network emits this exact shape so
 * the downstream automation (command center sheet, Gmail draft, internal
 * alert) can treat all ten domains as one lead source.
 *
 * Legacy aliases (name/email/phone/event_type/...) are kept so the payload
 * stays compatible with the existing Apps Script contact pipeline.
 */
export function normalizeLead(input = {}) {
  const site = input.site ?? {};
  const guestCount = toCount(input.guestCount);

  const lead = {
    // Source attribution
    siteId: str(site.siteId || input.siteId),
    domain: str(site.domain || input.domain),
    sourcePath: str(input.sourcePath) || "/",
    sourceCampaign: str(input.sourceCampaign),
    concept: str(site.concept || input.concept) || "brand",

    // Contact
    contactName: str(input.contactName),
    contactEmail: str(input.contactEmail),
    contactPhone: str(input.contactPhone),

    // Event
    eventType: str(input.eventType),
    eventDate: str(input.eventDate),
    guestCount,
    eventArea: str(input.eventArea),
    venue: str(input.venue),
    budget: str(input.budget),

    // Menu
    menuPackage: str(input.menuPackage),
    menuInterest: str(input.menuInterest || input.menuPackage),
    menuSelections: sanitizeSelections(input.menuSelections),
    dietaryNotes: arr(input.dietaryNotes),
    barInterest: str(input.barInterest),
    estimate: input.estimate == null ? "" : String(input.estimate),
    notes: str(input.notes),

    submittedAt: input.submittedAt || new Date().toISOString(),
  };

  lead.source = [lead.domain, lead.sourcePath].filter(Boolean).join("") || lead.siteId;

  // Aliases preserved for the existing lead automation.
  Object.assign(lead, {
    name: lead.contactName,
    clientName: lead.contactName,
    email: lead.contactEmail,
    phone: lead.contactPhone,
    event_type: lead.eventType,
    event_date: lead.eventDate,
    guest_count: lead.guestCount,
    tierName: lead.menuPackage,
    message: lead.notes,
    menuNotes: lead.notes,
  });

  return lead;
}

/** Required-field check shared by the quote form and menu builder. */
export function validateLead(lead) {
  const errors = [];
  if (!lead.contactName) errors.push("Please add your name.");
  if (!lead.contactEmail && !lead.contactPhone) {
    errors.push("Please add an email or phone number so we can reply.");
  }
  return errors;
}

/**
 * Submit a normalized lead. When VITE_LEAD_ENDPOINT is configured the payload
 * POSTs there as JSON (the backend owns internal alerts and customer-draft
 * creation — nothing here ever auto-sends a customer email). Without an
 * endpoint, we fall back to opening a pre-filled email draft addressed to the
 * shared inbox, so quotes still route to one place on a static-only deploy.
 */
export async function submitLead(lead) {
  if (LEAD_ENDPOINT) {
    const response = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!response.ok) {
      throw new Error(`Lead endpoint responded ${response.status}`);
    }
    return { ok: true, method: "endpoint" };
  }

  if (typeof window !== "undefined") {
    window.location.href = buildMailtoUrl(lead);
  }
  return { ok: true, method: "mailto" };
}

export function buildMailtoUrl(lead, toEmail = LEAD_TO_EMAIL) {
  const subject = `Quote request — ${lead.eventType || "event"} · ${lead.domain || lead.siteId || "catering site"}`;
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatLeadEmailBody(lead))}`;
}

export function formatLeadEmailBody(lead) {
  const lines = [
    "New catering quote request",
    "",
    `Name: ${lead.contactName}`,
    `Email: ${lead.contactEmail}`,
    `Phone: ${lead.contactPhone || "—"}`,
    "",
    `Event type: ${lead.eventType || "—"}`,
    `Event date: ${lead.eventDate || "flexible / not set"}`,
    `Guests: ${lead.guestCount || "—"}`,
    `Area: ${lead.eventArea || "—"}`,
    lead.venue ? `Venue: ${lead.venue}` : "",
    lead.budget ? `Budget: ${lead.budget}` : "",
    "",
    lead.menuPackage ? `Package: ${lead.menuPackage}` : "",
    ...formatSelections(lead.menuSelections),
    lead.dietaryNotes?.length ? `Dietary: ${lead.dietaryNotes.join(", ")}` : "",
    lead.barInterest ? `Bar interest: ${lead.barInterest}` : "",
    lead.estimate ? `Planning estimate shown: ${lead.estimate}` : "",
    lead.notes ? `Notes: ${lead.notes}` : "",
    "",
    `Source: ${lead.source}`,
    `Site: ${lead.siteId} (${lead.concept})`,
    `Submitted: ${lead.submittedAt}`,
  ];
  return lines.filter((line) => line !== "").join("\n");
}

function formatSelections(selections = {}) {
  return Object.entries(selections)
    .filter(([, items]) => items?.length)
    .map(([section, items]) => `${section}: ${items.join(", ")}`);
}

function sanitizeSelections(selections) {
  if (!selections || typeof selections !== "object") return {};
  const clean = {};
  for (const [key, value] of Object.entries(selections)) {
    const items = arr(value);
    if (items.length) clean[key] = items;
  }
  return clean;
}

function toCount(value) {
  const count = Number.parseInt(value, 10);
  return Number.isFinite(count) && count > 0 ? count : null;
}

function str(value) {
  return typeof value === "string" ? value.trim() : value == null ? "" : String(value).trim();
}

function arr(value) {
  return Array.isArray(value) ? value.map(str).filter(Boolean) : [];
}
