import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap.js";
import { skills } from "../data/resume.js";
import "./Skills.css";

const ROW_TILT = [-5, 3, -7, 2, -3, 6];
const ROW_OVERLAP = [0, -12, -12, -12, -12, -12];
const ROW_Z = [3, 6, 2, 5, 1, 4];

function loopItems(items, minUnits = 6) {
  const unit = Array.from({ length: minUnits }, () => items).flat();
  return [...unit, ...unit];
}

export default function Skills() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from(".skills__row", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 78%",
        },
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" className="section skills" ref={root}>
      <div className="container skills__head">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <span className="section-index">04</span>
        </div>
      </div>

      <div className="skills__marquee">
        {skills.map((group, i) => (
          <div
            className="skills__row"
            key={group.group}
            style={{
              "--tilt": `${ROW_TILT[i % ROW_TILT.length]}deg`,
              marginTop: `${ROW_OVERLAP[i % ROW_OVERLAP.length]}px`,
              zIndex: ROW_Z[i % ROW_Z.length],
            }}
          >
            <div
              className="skills__row-track"
              style={{
                animationDuration: `${34 + i * 5}s`,
                animationDirection: i % 2 === 0 ? "normal" : "reverse",
              }}
            >
              {loopItems(group.items).map((item, idx) => (
                <span className="skills__pill" key={`${item}-${idx}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
