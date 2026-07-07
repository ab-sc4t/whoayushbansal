import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap.js";
import { profile, stats } from "../data/resume.js";
import "./Hero.css";

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.15,
      });

      tl.from(".hero__eyebrow", { opacity: 0, y: 12, duration: 0.6 })
        .from(
          ".hero__title-line",
          { opacity: 0, y: "100%", duration: 0.9, stagger: 0.08 },
          "-=0.3"
        )
        .from(".hero__summary", { opacity: 0, y: 16, duration: 0.7 }, "-=0.5")
        .from(".hero__actions .btn", { opacity: 0, y: 12, duration: 0.5, stagger: 0.08 }, "-=0.4")
        .from(".hero__stat", { opacity: 0, y: 14, duration: 0.5, stagger: 0.08 }, "-=0.3")
        .from(".hero__scrollcue", { opacity: 0, duration: 0.6 }, "-=0.2");

      // subtle parallax on the big background label
      gsap.to(".hero__ghost", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <section id="top" className="hero" ref={root}>
      <span className="hero__ghost mono" aria-hidden="true">
        BACKEND
      </span>

      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">
          {profile.title} — {profile.focus}
        </p>

        <h1 className="hero__title">
          <span className="hero__title-row">
            <span className="hero__title-line">Ayush</span>
          </span>
          <span className="hero__title-row">
            <span className="hero__title-line accent">Bansal.</span>
          </span>
        </h1>

        <p className="hero__summary">{profile.summary}</p>

        <div className="hero__actions">
          <a href="#contact" className="btn btn-primary">
            Get in touch
          </a>
          <a href="#experience" className="btn">
            View experience
          </a>
        </div>

        <div className="hero__stats" role="list" aria-label="Key metrics">
          {stats.map((s) => (
            <div className="hero__stat" role="listitem" key={s.label}>
              <span className="hero__stat-value mono">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scrollcue mono" aria-hidden="true">
        <span className="hero__scrollcue-line" />
        scroll
      </div>
    </section>
  );
}
