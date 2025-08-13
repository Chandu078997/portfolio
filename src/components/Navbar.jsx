import React, { useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">GAYAM CHANDANA</div>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {NAV_ITEMS.map(({ id, label }) => (
            <Link
              key={id}
              to={id}
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}    // Adjust for fixed navbar height
              className="nav-link"
              activeClass="active"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}

          <a
            className="cta"
            href="/resume_chandana1.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Download Resume
          </a>
        </nav>

        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label="menu"
          aria-expanded={open}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>
    </header>
  );
}
