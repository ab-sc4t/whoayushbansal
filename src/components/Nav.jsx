import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/gsap.js";
import { profile } from "../data/resume.js";
import "./Nav.css";

const LINKS = [
  { href: "#about", label: "About", num: "01" },
  { href: "#experience", label: "Experience", num: "02" },
  { href: "#skills", label: "Skills", num: "03" },
  { href: "#contact", label: "Contact", num: "04" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef(null);
  const navRef = useRef(null);

  useGSAP(() => {
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });

    ScrollTrigger.create({
      start: 40,
      onUpdate: (self) => {
        navRef.current?.classList.toggle("nav--scrolled", self.scroll() > 40);
      },
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = () => setOpen(false);

  return (
    <>
      <header className="nav" ref={navRef}>
        <div className="nav__progress" ref={progressRef} />
        <div className="nav__inner container">
          <a href="#top" className="nav__mark mono">
            AB<span className="accent">.</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                <span className="nav__link-num mono">{link.num}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <a href={`mailto:${profile.email}`} className="btn nav__cta">
            Get in touch
          </a>

          <button
            className={`nav__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Rendered as a sibling, not a descendant, of .nav: .nav has
          backdrop-filter, which makes it the containing block for any
          position:fixed descendant, collapsing this panel's inset to
          .nav's own ~72px height instead of the viewport. */}
      <div className={`nav__mobile ${open ? "is-open" : ""}`}>
        <nav aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav__mobile-link" onClick={handleLinkClick}>
              <span className="mono nav__link-num">{link.num}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="btn btn-primary" onClick={handleLinkClick}>
          Get in touch
        </a>
      </div>
    </>
  );
}
