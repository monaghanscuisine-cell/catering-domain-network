import { Link } from "react-router-dom";
import { getHubSite, sites } from "../config/sites/index.js";
import { useSite } from "../site-context.jsx";

export default function Footer() {
  const site = useSite();
  const hub = getHubSite();
  const isHub = site.siteId === hub.siteId;
  const satellites = sites.filter((entry) => entry.siteId !== hub.siteId);

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="brand-mark small">{site.brand.mark}</span>
          <div>
            <p>{site.brand.name}</p>
            <small>
              {isHub
                ? "Monaghan's Cuisine · Redding, California"
                : "Part of the MC Catering / Monaghan's Cuisine family"}
            </small>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/menu-builder">Menu Builder</Link>
          <Link to="/privacy">Privacy</Link>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </nav>
      </div>
      <div className="footer-network">
        {isHub ? (
          <>
            <span>Our kitchens online:</span>
            {satellites.map((entry) => (
              <a key={entry.siteId} href={`https://${entry.domain}`} rel="noopener">
                {entry.domain}
              </a>
            ))}
          </>
        ) : (
          <span>
            Main kitchen: <a href={`https://${hub.domain}`} rel="noopener">{hub.domain}</a>
            {" · "}Serving {site.serviceAreas.slice(0, 4).join(", ")} and beyond.
          </span>
        )}
      </div>
    </footer>
  );
}
