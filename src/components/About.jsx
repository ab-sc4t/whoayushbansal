import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap.js";
import { education } from "../data/resume.js";
import "./About.css";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from(".about__reveal", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
        },
      });

      gsap.from(".about__edu-row", {
        opacity: 0,
        x: -16,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".about__edu",
          start: "top 85%",
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: 0.5,
        },
      });
      tl.to(".about__line--1", { color: "var(--accent)", duration: 1 }, 0)
        .to(".about__line--2", { color: "var(--accent)", duration: 1 }, 1)
        .to(".about__line--3", { color: "var(--accent)", duration: 1 }, 2);
    },
    { scope: root }
  );

  return (
    <section id="about" className="section about" ref={root}>
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow about__reveal">About</p>
          <span className="section-index">01</span>
        </div>

        <div className="about__grid">
          <div className="about__lead about__reveal">
            <h2>
              <span className="about__line about__line--1">I like backend systems</span>
              <span className="about__line about__line--2">that are measured, not</span>
              <span className="about__line about__line--3">guessed at.</span>
            </h2>
          </div>

          <div className="about__body">
            <p className="about__reveal">
              I'm a backend engineer working at the intersection of performance
              optimization, ML model serving, and cloud infrastructure. My internship
              at HyperVerge converted into a full-time SDE1 offer. I now build the
              production inference systems and APIs that sit underneath that
              company's identity platform.
            </p>
            <p className="about__reveal">
              Most of my work starts with a bottleneck: a slow endpoint, an
              oversized Docker image, a GPU sitting idle between requests. I profile
              it, form a hypothesis, benchmark alternatives, and ship the version
              that holds up under load across the Python, Node.js, and infra
              layers.
            </p>
            <p className="about__reveal">
              Before HyperVerge, I picked up fullstack and frontend experience
              across three internships, which is part of why I care about the
              whole path a request takes, not just the layer I happen to be
              paid to touch.
            </p>

            <div className="about__edu">
              <p className="eyebrow about__reveal" style={{ marginBottom: 18 }}>
                Education
              </p>
              {education.map((e) => (
                <div className="about__edu-row" key={e.school}>
                  <div>
                    <p className="about__edu-school">{e.school}</p>
                    <p className="about__edu-detail">{e.detail}</p>
                  </div>
                  <span className="mono about__edu-period">{e.period}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
