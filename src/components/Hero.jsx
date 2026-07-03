import { ArrowRight, CalendarCheck, Check, GlassWater, Utensils } from "lucide-react";
import { Link } from "react-router-dom";
import { assetPath } from "../lib/env.js";
import { useSite } from "../site-context.jsx";

/**
 * One hero component, ten treatments. The variant controls structure;
 * the theme controls color, type, and texture — together every site
 * opens differently.
 */
export default function Hero() {
  const site = useSite();
  const { hero, heroVariant } = site;

  return (
    <section className={`hero hero-${heroVariant} section-pad`} aria-label={`${site.brand.name} introduction`}>
      <div className="hero-copy">
        <p className="overline">{hero.overline}</p>
        <h1>{hero.heading}</h1>
        <p className="hero-sub">{hero.sub}</p>
        <div className="hero-actions">
          <Link className="button primary" to={hero.primaryCta.to}>
            {hero.primaryCta.label} <ArrowRight size={18} />
          </Link>
          {hero.secondaryCta ? (
            <a className="button secondary" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          ) : null}
        </div>
        {hero.badges?.length ? (
          <div className="hero-proof" aria-label="Service highlights">
            {hero.badges.map((badge) => (
              <span key={badge}>
                <Check size={16} /> {badge}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <HeroMedia hero={hero} variant={heroVariant} />
    </section>
  );
}

function HeroMedia({ hero, variant }) {
  const [main, side, third] = hero.images;

  if (variant === "banner" || variant === "overlay") {
    // Image is the backdrop; rendered as a positioned layer.
    return (
      <div className="hero-backdrop" aria-hidden="true">
        <img src={assetPath(main.src)} alt="" loading="eager" />
        <div className="hero-scrim" />
      </div>
    );
  }

  if (variant === "collage" || variant === "marquee" || variant === "grid") {
    return (
      <div className="hero-media" aria-label="Event imagery">
        {hero.images.map((image, index) => (
          <img
            key={image.src}
            className={`hero-tile tile-${index + 1}`}
            src={assetPath(image.src)}
            alt={image.alt}
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>
    );
  }

  if (variant === "centered") {
    return (
      <div className="hero-media" aria-label="Event imagery">
        <img className="hero-image-main" src={assetPath(main.src)} alt={main.alt} loading="eager" />
        {side ? <img className="hero-image-side" src={assetPath(side.src)} alt={side.alt} loading="lazy" /> : null}
      </div>
    );
  }

  // split, split-reverse, colorblock, frame
  return (
    <div className="hero-media" aria-label="Event imagery">
      <img className="hero-image-main" src={assetPath(main.src)} alt={main.alt} loading="eager" />
      {side ? <img className="hero-image-side" src={assetPath(side.src)} alt={side.alt} loading="lazy" /> : null}
      {third ? <img className="hero-image-third" src={assetPath(third.src)} alt={third.alt} loading="lazy" /> : null}
      {hero.planCard ? <PlanCard card={hero.planCard} /> : null}
    </div>
  );
}

function PlanCard({ card }) {
  const icons = [CalendarCheck, Utensils, GlassWater];
  return (
    <div className="hero-plan-card" aria-label="Planning highlights">
      <span>{card.label}</span>
      <strong>{card.heading}</strong>
      <div>
        {card.points.map((point, index) => {
          const PointIcon = icons[index % icons.length];
          return (
            <p key={point}>
              <PointIcon size={15} /> {point}
            </p>
          );
        })}
      </div>
    </div>
  );
}
