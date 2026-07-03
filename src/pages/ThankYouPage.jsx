import { CalendarCheck, MailCheck, UtensilsCrossed } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSite } from "../site-context.jsx";

export default function ThankYouPage() {
  const site = useSite();
  const location = useLocation();
  const lead = location.state?.lead;
  const method = location.state?.method;

  return (
    <main className="static-page section-pad">
      <div className="static-page-inner narrow">
        <p className="overline">Request received</p>
        <h1>Thank you — your request is in.</h1>

        {method === "mailto" ? (
          <p className="notice">
            Your email app should have opened with your request pre-filled and addressed to{" "}
            <strong>{site.contact.email}</strong>. Press send to finish — if it didn't open, email us
            directly and mention your event date.
          </p>
        ) : (
          <p>
            Your details are on their way to our kitchen at <strong>{site.contact.email}</strong>.
          </p>
        )}

        <ul className="expectation-list">
          <li>
            <MailCheck size={18} />
            A real person reviews every request — expect a personal reply within one to two business days.
          </li>
          <li>
            <CalendarCheck size={18} />
            Submitting this request doesn't hold your date yet. We'll confirm availability in our reply.
          </li>
          <li>
            <UtensilsCrossed size={18} />
            Menus and estimates stay flexible until you've approved the final quote — nothing is booked or
            charged.
          </li>
        </ul>

        {lead?.menuPackage ? (
          <div className="lead-recap">
            <h2>What you sent</h2>
            <p>
              {lead.menuPackage}
              {lead.guestCount ? ` · ${lead.guestCount} guests` : ""}
              {lead.eventArea ? ` · ${lead.eventArea}` : ""}
              {lead.eventDate ? ` · ${lead.eventDate}` : ""}
            </p>
          </div>
        ) : null}

        <div className="hero-actions">
          <Link className="button primary" to="/">
            Back to {site.brand.name}
          </Link>
          <Link className="button secondary" to="/menu-builder">
            Build Another Menu
          </Link>
        </div>
      </div>
    </main>
  );
}
