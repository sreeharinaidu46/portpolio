import React, { useEffect, useState } from "react";
import "./Navbar.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certs", label: "Certifications" }, // was "certs"
  { id: "projects", label: "Projects" },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const OFFSET = 80;
  const top = el.getBoundingClientRect().top + window.pageYOffset - OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function NavBar({
  name = "Sreeharinaidu Ranganu",
  onAuroraToggle,
}) {
  const [open, setOpen] = useState(false);

  const initials = name
    .split(" ")
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join("");

  const [aurora, setAurora] = useState(() => {
    return localStorage.getItem("auroraTheme") === "on";
  });

  useEffect(() => {
    const cls = "theme-aurora";
    if (aurora) document.body.classList.add(cls);
    else document.body.classList.remove(cls);
    localStorage.setItem("auroraTheme", aurora ? "on" : "off");
    onAuroraToggle?.(aurora);
  }, [aurora, onAuroraToggle]);

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      setTimeout(() => scrollToId(id), 0);
    }
  }, []);

  const handleLinkClick = (id) => {
    setOpen(false);
    scrollToId(id);
    if (window?.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  // keep resume file in /public
  const resumeHref = `${process.env.PUBLIC_URL}/sreehari_resume.pdf`;

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        {/* Left: logo + name */}
        <button
          type="button"
          className="brand"
          onClick={() => handleLinkClick("about")}
          aria-label="Go to top"
        >
          <span className="brand-logo">{initials}</span>
          <span className="brand-name">{name}</span>
        </button>

        {/* Desktop links */}
        <nav className="links">
          {LINKS.map((l) => (
            <button
              key={l.id}
              type="button"
              className="link"
              onClick={() => handleLinkClick(l.id)}
            >
              {l.label}
            </button>
          ))}

          {/* Resume now styled like a normal link (no pill) */}
          <a className="link" href={resumeHref} download>
            Resume
          </a>

          {/* Aurora switch */}
          <button
            type="button"
            className={`link toggle ${aurora ? "on" : ""}`}
            onClick={() => setAurora((v) => !v)}
            aria-pressed={aurora}
            title="Toggle Aurora theme"
          >
            Aurora
          </button>
        </nav>

        {/* Burger (mobile) */}
        <button
          type="button"
          className={`burger ${open ? "open" : ""}`}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div id="mobile-menu" className={`dropdown ${open ? "open" : ""}`}>
        {LINKS.map((l) => (
          <button
            key={l.id}
            type="button"
            className="dd-link"
            onClick={() => handleLinkClick(l.id)}
          >
            {l.label}
          </button>
        ))}

        {/* Resume in mobile dropdown */}
        <a className="dd-link" href={resumeHref} download onClick={() => setOpen(false)}>
          Resume
        </a>

        <button
          type="button"
          className="dd-link"
          onClick={() => {
            setAurora((v) => !v);
            setOpen(false);
          }}
        >
          {aurora ? "Aurora: On" : "Aurora: Off"}
        </button>
      </div>
    </header>
  );
}
