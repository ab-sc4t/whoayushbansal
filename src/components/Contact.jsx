import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap.js";
import { profile } from "../data/resume.js";
import "./Contact.css";

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from(".contact__reveal", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
        },
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" className="section contact" ref={root}>
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow contact__reveal">Contact</p>
          <span className="section-index">05</span>
        </div>

        <h2 className="contact__headline contact__reveal">
          Let's build something<br />that holds up under load.
        </h2>

        <a href={`mailto:${profile.email}`} className="contact__email contact__reveal">
          {profile.email}
        </a>

        <div className="contact__grid contact__reveal">
          <a href={`mailto:${profile.email}`} className="contact__link">
            <span className="mono">Email</span>
            <span>{profile.email}</span>
          </a>
<a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="contact__link">
            <span className="mono">LinkedIn</span>
            <span>{profile.linkedin}</span>
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="contact__link">
            <span className="mono">GitHub</span>
            <span>{profile.github}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
