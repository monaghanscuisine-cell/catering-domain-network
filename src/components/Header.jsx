import { Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSite } from "../site-context.jsx";

export default function Header() {
  const site = useSite();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <Link className="brand-lockup" to="/" onClick={close}>
        <span className="brand-mark">{site.brand.mark}</span>
        <span>
          <span className="brand-small">{site.brand.small}</span>
          <strong>{site.brand.name}</strong>
        </span>
      </Link>
      <button
        className="nav-toggle icon-button"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation" : "Open navigation"}
      >
        {open ? <X size={22} /> : <MenuIcon size={22} />}
      </button>
      <nav className={open ? "primary-nav open" : "primary-nav"} aria-label="Primary navigation">
        <NavLink to="/" end onClick={close}>
          Home
        </NavLink>
        <NavLink to="/menu-builder" onClick={close}>
          Menu Builder
        </NavLink>
        <Link className="nav-cta" to="/menu-builder" onClick={close}>
          {site.hero.primaryCta.label}
        </Link>
      </nav>
    </header>
  );
}
