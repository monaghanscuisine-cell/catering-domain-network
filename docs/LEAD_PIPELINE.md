# Lead Pipeline Contract

Every quote form and menu-builder submission on all ten domains normalizes into one payload before it goes anywhere. The normalizer lives in [`src/lib/lead.js`](../src/lib/lead.js) and is covered by `tests/lead-payload.test.mjs`.

## Flow

```
any domain / landing page
  → quote form or menu builder
  → normalizeLead()            (shared payload + attribution)
  → submitLead()
      ├─ VITE_LEAD_ENDPOINT set → POST JSON to backend
      │     → command center sheet → internal alert → DRAFTED customer reply
      └─ no endpoint            → visitor's mail app opens, pre-addressed to
                                  VITE_LEAD_TO_EMAIL (default monaghanscuisine@gmail.com)
  → /thank-you (expectation-setting, noindex)
```

**Safety rule preserved:** nothing in this repo sends email to the customer automatically. Internal notifications are the backend's job; customer replies are drafted for review.

## Payload shape

```jsonc
{
  // Source attribution — on every lead
  "siteId": "chico-taco",
  "domain": "chicotacocatering.com",
  "sourcePath": "/menu-builder",
  "sourceCampaign": "spring-launch",        // from ?utm_campaign
  "concept": "taco",                         // brand | wedding | taco | barbecue | brazilian-barbecue | mobile-bar
  "source": "chicotacocatering.com/menu-builder",

  // Contact
  "contactName": "Dana Guest",
  "contactEmail": "dana@example.com",
  "contactPhone": "530-555-0000",

  // Event
  "eventType": "Graduation party",
  "eventDate": "2026-08-15",
  "guestCount": 85,
  "eventArea": "Chico",
  "venue": "",
  "budget": "",

  // Menu
  "menuPackage": "Event Taco Buffet",
  "menuInterest": "Event Taco Buffet",
  "menuSelections": { "proteins": ["Citrus carne asada"], "salsas": ["Guacamole"] },
  "dietaryNotes": ["Vegetarian options"],
  "barInterest": "Agua fresca bar",
  "estimate": "$2,040",
  "notes": "Backyard party near campus.",
  "submittedAt": "2026-07-02T19:00:00.000Z"
}
```

## Legacy aliases

For compatibility with the existing Apps Script / command-center automation, every payload also carries: `name`, `clientName`, `email`, `phone`, `event_type`, `event_date`, `guest_count`, `tierName`, `message`, `menuNotes`, and `source`.

## Backend expectations

A `VITE_LEAD_ENDPOINT` implementation should:

1. Accept `POST` with `Content-Type: application/json` and the payload above; respond 2xx on success (non-2xx shows the visitor a "email us directly" fallback message).
2. Log the lead with its attribution fields so per-domain ad/SEO performance can be judged later.
3. Alert Daniel internally, and only *draft* any customer-facing reply.
4. Handle CORS for the ten production domains.

## Validation rules (client-side)

- Name required.
- Email **or** phone required.
- Guest counts are clamped to the selected package minimum in the builder; estimates are always labeled as planning starting points.
