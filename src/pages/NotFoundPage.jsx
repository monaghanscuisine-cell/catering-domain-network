import { Link } from "react-router-dom";
import { useSite } from "../site-context.jsx";

export default function NotFoundPage() {
  const site = useSite();
  return (
    <main className="static-page section-pad">
      <div className="static-page-inner narrow">
        <p className="overline">404</p>
        <h1>That page wandered off the buffet line.</h1>
        <p>Let's get you back to the good stuff.</p>
        <div className="hero-actions">
          <Link className="button primary" to="/">
            {site.brand.name} Home
          </Link>
          <Link className="button secondary" to="/menu-builder">
            Open the Menu Builder
          </Link>
        </div>
      </div>
    </main>
  );
}
