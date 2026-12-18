import React, { useEffect, useState } from "react";
import { FiSun, FiMoon, FiArrowDownRight } from "react-icons/fi";
import { profile } from "../content";
import resumePdf from "../Assets/Resume.pdf";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

function Nav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label={`${profile.name}, back to top`}>
          <span className="nav__mark">GZ</span>
          <span className="nav__name">{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a className="btn btn--small" href={resumePdf} target="_blank" rel="noreferrer">
            Résumé <FiArrowDownRight />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Nav;
