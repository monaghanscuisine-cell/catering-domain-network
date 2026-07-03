import { ArrowRight, ClipboardList, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { getBuilder } from "../config/builders/index.js";
import { assetPath } from "../lib/env.js";
import { useSite } from "../site-context.jsx";
import { Icon } from "./icons.jsx";

export function AreaRail() {
  const site = useSite();
  return (
    <section className="service-area-rail" aria-label="Primary service areas">
      {site.areaRail.map((area) => (
        <a href="#quote" key={area}>
          <MapPin size={16} />
          {area}
        </a>
      ))}
    </section>
  );
}

export function IntroBand() {
  const site = useSite();
  return (
    <section className="story-band">
      <div>
        <p className="overline">{site.intro.overline}</p>
        <h2>{site.intro.heading}</h2>
      </div>
      <p>{site.intro.body}</p>
    </section>
  );
}

export function ServiceGrid() {
  const site = useSite();
  return (
    <section className="section-pad service-grid" id="services">
      {site.services.map((service) => (
        <article className="service-card" key={service.title}>
          <span className="service-icon">
            <Icon name={service.icon} />
          </span>
          <h3>{service.title}</h3>
          <p>{service.body}</p>
        </article>
      ))}
    </section>
  );
}

export function PackagesPreview() {
  const site = useSite();
  const builder = getBuilder(site.builderId);
  return (
    <section className="menu-preview section-pad" id="packages">
      <div className="section-heading">
        <p className="overline">Menu paths</p>
        <h2>Start with the event style, then build the exact menu.</h2>
      </div>
      <div className="package-grid">
        {builder.packages.map((pack) => (
          <article className="package-card" key={pack.id}>
            <span>${pack.price}/guest</span>
            <h3>{pack.name}</h3>
            <p>{pack.note}</p>
            <small>{pack.minimum}+ guest planning minimum</small>
          </article>
        ))}
      </div>
      <Link className="button primary centered" to="/menu-builder">
        Open the {builder.name} <ClipboardList size={18} />
      </Link>
    </section>
  );
}

export function FeatureSplit() {
  const site = useSite();
  const { feature } = site;
  return (
    <section className="split-section section-pad">
      <div className="image-stack">
        {feature.images.map((image) => (
          <img key={image.src} src={assetPath(image.src)} alt={image.alt} loading="lazy" />
        ))}
      </div>
      <div className="content-column">
        <p className="overline">{feature.overline}</p>
        <h2>{feature.heading}</h2>
        <p>{feature.body}</p>
        <ul className="check-list">
          {feature.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Gallery() {
  const site = useSite();
  return (
    <section className="photo-library-section section-pad" aria-label="Event photo gallery">
      <div className="section-heading">
        <p className="overline">From real events</p>
        <h2>Proof, plated.</h2>
      </div>
      <div className="photo-library-grid">
        {site.gallery.map((photo, index) => (
          <figure className={index === 0 ? "feature" : ""} key={photo.src}>
            <img src={assetPath(photo.src)} alt={photo.alt} loading="lazy" />
            {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Faqs() {
  const site = useSite();
  return (
    <section className="faq-section section-pad" id="faqs">
      <div className="section-heading">
        <p className="overline">Good questions</p>
        <h2>Answers before you even ask.</h2>
      </div>
      <div className="faq-list">
        {site.faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand() {
  const site = useSite();
  return (
    <section className="cta-band">
      <p className="overline">{site.ctaBand.overline}</p>
      <h2>{site.ctaBand.heading}</h2>
      <Link className="button light" to="/menu-builder">
        {site.ctaBand.button} <ArrowRight size={18} />
      </Link>
    </section>
  );
}
