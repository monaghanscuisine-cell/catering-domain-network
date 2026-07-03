import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { builders, getBuilder } from "../src/config/builders/index.js";
import { HUB_SITE_ID, getSite, resolveSiteId, sites } from "../src/config/sites/index.js";
import { LEAD_CONCEPTS } from "../src/lib/lead.js";
import { buildHeadTags, routeMeta } from "../src/lib/seo.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED_DOMAINS = [
  "mccateringca.com",
  "cateringchico.com",
  "chicoweddingcatering.com",
  "chicotacocatering.com",
  "reddingweddingcatering.com",
  "reddingtacocatering.com",
  "shastacountybarbecuecatering.com",
  "reddingbrazilianbarbecue.com",
  "shastaeventcatering.com",
  "shastamobilebar.com",
];

test("network has exactly the 10 planned domains", () => {
  assert.equal(sites.length, 10);
  assert.deepEqual(
    sites.map((site) => site.domain).sort(),
    [...EXPECTED_DOMAINS].sort(),
  );
});

test("site identities are unique (id, domain, theme, hero variant, title, description)", () => {
  for (const key of ["siteId", "domain", "theme", "heroVariant"]) {
    const values = sites.map((site) => site[key]);
    assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
  }
  const titles = sites.map((site) => site.seo.title);
  assert.equal(new Set(titles).size, titles.length, "duplicate SEO titles");
  const descriptions = sites.map((site) => site.seo.description);
  assert.equal(new Set(descriptions).size, descriptions.length, "duplicate SEO descriptions");
});

test("every site is complete and its builder exists", () => {
  for (const site of sites) {
    assert.ok(LEAD_CONCEPTS.includes(site.concept), `${site.siteId}: bad concept ${site.concept}`);
    assert.ok(site.brand.name, `${site.siteId}: brand name`);
    assert.ok(site.contact.email.includes("@"), `${site.siteId}: contact email`);
    assert.ok(site.hero.heading.length > 10, `${site.siteId}: hero heading`);
    assert.ok(site.hero.images.length >= 1, `${site.siteId}: hero images`);
    assert.ok(site.services.length >= 3, `${site.siteId}: services`);
    assert.ok(site.gallery.length >= 4, `${site.siteId}: gallery`);
    assert.ok(site.faqs.length >= 3, `${site.siteId}: faqs`);
    assert.ok(site.serviceAreas.length >= 4, `${site.siteId}: serviceAreas`);
    assert.ok(site.eventTypes.length >= 4, `${site.siteId}: eventTypes`);
    assert.ok(site.builderMeta.title, `${site.siteId}: builderMeta`);
    assert.doesNotThrow(() => getBuilder(site.builderId), `${site.siteId}: unknown builder`);
    assert.ok(site.seo.title.length <= 70, `${site.siteId}: title too long (${site.seo.title.length})`);
    assert.ok(site.seo.description.length <= 320, `${site.siteId}: description too long`);
  }
});

test("all six builder variants exist and are used by the network", () => {
  const expected = ["general", "wedding", "taco-bar", "bbq", "brazilian", "mobile-bar"];
  assert.deepEqual(Object.keys(builders).sort(), [...expected].sort());
  const used = new Set(sites.map((site) => site.builderId));
  for (const id of expected) {
    assert.ok(used.has(id), `builder ${id} is not used by any site`);
  }
});

test("builder configs are internally consistent", () => {
  for (const builder of Object.values(builders)) {
    assert.ok(builder.packages.length >= 3, `${builder.id}: packages`);
    assert.ok(builder.sections.length >= 3, `${builder.id}: sections`);
    for (const section of builder.sections) {
      assert.ok(section.limit >= 1 && section.items.length >= section.limit, `${builder.id}/${section.id}: limit vs items`);
    }
    const sectionIds = new Set(builder.sections.map((section) => section.id));
    for (const key of Object.keys(builder.defaults.selected ?? {})) {
      assert.ok(sectionIds.has(key), `${builder.id}: default selection for unknown section ${key}`);
    }
    const packageIds = builder.packages.map((pack) => pack.id);
    assert.ok(packageIds.includes(builder.defaults.packageId), `${builder.id}: default package`);
  }
});

test("every referenced image exists on disk", () => {
  for (const site of sites) {
    const refs = JSON.stringify(site).match(/\/images\/[^"\\]+/g) ?? [];
    assert.ok(refs.length >= 5, `${site.siteId}: too few images referenced`);
    for (const ref of new Set(refs)) {
      assert.ok(existsSync(join(root, "public", ref)), `${site.siteId}: missing image ${ref}`);
    }
  }
});

test("site resolution: explicit id, query param, hostname, hub fallback", () => {
  assert.equal(resolveSiteId({ explicitId: "shasta-bbq" }), "shasta-bbq");
  assert.equal(resolveSiteId({ search: "?site=chico-taco" }), "chico-taco");
  assert.equal(resolveSiteId({ hostname: "www.reddingbrazilianbarbecue.com" }), "redding-brazilian");
  assert.equal(resolveSiteId({ hostname: "localhost" }), HUB_SITE_ID);
  assert.equal(resolveSiteId({}), HUB_SITE_ID);
  assert.equal(getSite(HUB_SITE_ID).domain, "mccateringca.com");
});

test("head tags include canonical, schema, and per-route titles", () => {
  for (const site of sites) {
    const head = buildHeadTags(site, "/");
    assert.ok(head.includes(`<link rel="canonical" href="https://${site.domain}/" />`), `${site.siteId}: canonical`);
    assert.ok(head.includes("application/ld+json"), `${site.siteId}: schema`);
    assert.ok(head.includes("FAQPage"), `${site.siteId}: FAQ schema`);
    const thankYou = routeMeta(site, "/thank-you");
    assert.equal(thankYou.noindex, true);
    const builderMeta = routeMeta(site, "/menu-builder");
    assert.ok(builderMeta.title.includes(site.brand.name));
  }
});
