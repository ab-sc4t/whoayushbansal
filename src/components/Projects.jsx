import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap.js";
import { projects } from "../data/resume.js";
import "./Projects.css";

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from(".proj__card", {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".proj__grid",
          start: "top 80%",
        },
      });
    },
    { scope: root }
  );

  return (
    <section id="projects" className="section projects" ref={root}>
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <span className="section-index">03</span>
        </div>

        <p className="projects__note mono">
          placeholder content — real write-ups go here
        </p>

        <div className="proj__grid">
          {projects.map((p, i) => (
            <article className="proj__card" key={p.id}>
              <div className="proj__card-frame" aria-hidden="true">
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="proj__card-tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
