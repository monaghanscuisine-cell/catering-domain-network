import { Link } from "react-router-dom";
import { useSite } from "../site-context.jsx";

const EFFECTIVE_DATE = "July 2, 2026";

export default function PrivacyPage() {
  const site = useSite();

  return (
    <main className="static-page section-pad">
      <div className="static-page-inner">
        <p className="overline">Privacy policy</p>
        <h1>Your details stay in our kitchen.</h1>
        <p className="muted">
          Effective {EFFECTIVE_DATE} · Applies to {site.domain}, operated by MC Catering / Monaghan's
          Cuisine.
        </p>

        <h2>What we collect</h2>
        <p>
          When you request a quote or use the menu builder, we collect what you type: your name, email,
          phone number if you share it, and the event details you provide (date, guest count, location,
          menu choices, and notes). We also record which of our sites and pages the request came from so we
          know how you found us.
        </p>

        <h2>How we use it</h2>
        <p>
          For one purpose: responding to your catering inquiry and, if you book, planning and delivering
          your event. Your information goes to our kitchen's inbox and internal planning tools. We do not
          send marketing blasts, and we do not add you to any list you didn't ask for.
        </p>

        <h2>What we never do</h2>
        <ul>
          <li>We never sell, rent, or trade your personal information.</li>
          <li>We never share your details with third parties for their marketing.</li>
          <li>We never auto-send follow-up emails — every reply you get is written by a person.</li>
        </ul>

        <h2>Cookies and analytics</h2>
        <p>
          This site works without tracking cookies. If we add basic, privacy-respecting analytics in the
          future, this page will be updated first.
        </p>

        <h2>Retention and your choices</h2>
        <p>
          Inquiry details are kept only as long as needed to respond to you and manage booked events. Want
          your information deleted or corrected? Email{" "}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> and we'll take care of it.
        </p>

        <h2>Our family of sites</h2>
        <p>
          {site.domain} is one of a small family of local catering sites run by MC Catering / Monaghan's
          Cuisine in Redding, California. Quote requests from all of them route to the same kitchen and are
          handled under this same policy.
        </p>

        <p>
          Questions? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> ·{" "}
          <Link to="/">Back to home</Link>
        </p>
      </div>
    </main>
  );
}
