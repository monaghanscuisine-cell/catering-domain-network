import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildMailtoUrl,
  DEFAULT_LEAD_EMAIL,
  formatLeadEmailBody,
  normalizeLead,
  validateLead,
} from "../src/lib/lead.js";

const sampleSite = {
  siteId: "chico-taco",
  domain: "chicotacocatering.com",
  concept: "taco",
};

const sampleInput = {
  site: sampleSite,
  sourcePath: "/menu-builder",
  sourceCampaign: "spring-launch",
  contactName: "  Dana Guest  ",
  contactEmail: "dana@example.com",
  contactPhone: "530-555-0000",
  eventType: "Graduation party",
  eventDate: "2026-08-15",
  guestCount: "85",
  eventArea: "Chico",
  menuPackage: "Event Taco Buffet",
  menuSelections: {
    proteins: ["Citrus carne asada", "Chile-lime chicken"],
    salsas: ["Guacamole"],
    empty: [],
  },
  dietaryNotes: ["Vegetarian options"],
  barInterest: "Agua fresca bar",
  estimate: "$2,040",
  notes: "Backyard party near campus.",
};

test("normalizeLead carries full source attribution", () => {
  const lead = normalizeLead(sampleInput);
  assert.equal(lead.siteId, "chico-taco");
  assert.equal(lead.domain, "chicotacocatering.com");
  assert.equal(lead.concept, "taco");
  assert.equal(lead.sourcePath, "/menu-builder");
  assert.equal(lead.sourceCampaign, "spring-launch");
  assert.equal(lead.source, "chicotacocatering.com/menu-builder");
});

test("normalizeLead normalizes contact and event details", () => {
  const lead = normalizeLead(sampleInput);
  assert.equal(lead.contactName, "Dana Guest");
  assert.equal(lead.guestCount, 85);
  assert.equal(lead.eventArea, "Chico");
  assert.deepEqual(lead.menuSelections, {
    proteins: ["Citrus carne asada", "Chile-lime chicken"],
    salsas: ["Guacamole"],
  });
  assert.deepEqual(lead.dietaryNotes, ["Vegetarian options"]);
  assert.ok(lead.submittedAt.includes("T"), "submittedAt is an ISO timestamp");
});

test("normalizeLead preserves legacy aliases for the existing automation", () => {
  const lead = normalizeLead(sampleInput);
  assert.equal(lead.name, lead.contactName);
  assert.equal(lead.clientName, lead.contactName);
  assert.equal(lead.email, lead.contactEmail);
  assert.equal(lead.phone, lead.contactPhone);
  assert.equal(lead.event_type, lead.eventType);
  assert.equal(lead.event_date, lead.eventDate);
  assert.equal(lead.guest_count, lead.guestCount);
  assert.equal(lead.tierName, lead.menuPackage);
  assert.equal(lead.message, lead.notes);
  assert.equal(lead.menuInterest, "Event Taco Buffet");
});

test("normalizeLead tolerates minimal input", () => {
  const lead = normalizeLead({ contactName: "Sam", contactEmail: "sam@example.com" });
  assert.equal(lead.concept, "brand");
  assert.equal(lead.sourcePath, "/");
  assert.equal(lead.guestCount, null);
  assert.deepEqual(lead.menuSelections, {});
  assert.deepEqual(lead.dietaryNotes, []);
});

test("validateLead requires a name and one contact channel", () => {
  assert.equal(validateLead(normalizeLead(sampleInput)).length, 0);
  const missingAll = validateLead(normalizeLead({}));
  assert.equal(missingAll.length, 2);
  const phoneOnly = validateLead(normalizeLead({ contactName: "Sam", contactPhone: "530-555-1111" }));
  assert.equal(phoneOnly.length, 0);
});

test("email fallback routes to the shared inbox with full detail", () => {
  assert.equal(DEFAULT_LEAD_EMAIL, "monaghanscuisine@gmail.com");
  const lead = normalizeLead(sampleInput);
  const url = buildMailtoUrl(lead);
  assert.ok(url.startsWith(`mailto:${DEFAULT_LEAD_EMAIL}?subject=`));

  const body = formatLeadEmailBody(lead);
  assert.ok(body.includes("Dana Guest"));
  assert.ok(body.includes("Guests: 85"));
  assert.ok(body.includes("proteins: Citrus carne asada, Chile-lime chicken"));
  assert.ok(body.includes("Source: chicotacocatering.com/menu-builder"));
  assert.ok(body.includes("Site: chico-taco (taco)"));
});
