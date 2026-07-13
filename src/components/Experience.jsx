import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/gsap.js";
import { experience } from "../data/resume.js";
import "./Experience.css";

const COUNT = experience.length;

export default function Experience() {
  const section = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".exp__card");

      let active = 0;
      const focus = (index) => {
        if (index === active) return;
        active = index;
        cards.forEach((card, i) => {
          gsap.to(card, {
            opacity: i === index ? 1 : 0.25,
            scale: i === index ? 1 : 0.92,
            duration: 0.45,
            ease: "power2.out",
          });
        });
      };

      const mm = gsap.matchMedia();

      // Desktop/tablet: vertical scroll drives a pinned horizontal track,
      // one card fully in focus at a time.
      mm.add("(min-width: 861px)", () => {
        gsap.set(cards, {
          opacity: (i) => (i === 0 ? 1 : 0.25),
          scale: (i) => (i === 0 ? 1 : 0.92),
        });
        active = 0;

        const getDistance = () =>
          track.current.scrollWidth - track.current.parentElement.offsetWidth;

        const tween = gsap.to(track.current, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${getDistance() * 1.15}`,
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (COUNT - 1),
              duration: { min: 0.2, max: 0.5 },
              ease: "power1.inOut",
            },
            onUpdate: (self) => {
              focus(Math.round(self.progress * (COUNT - 1)));
            },
          },
        });

        return () => tween.scrollTrigger?.kill();
      });

      // Mobile: same pinned horizontal track as desktop, but each card is a
      // clipped window — scrolling first reveals that card's content top to
      // bottom (via an inner translateY), and only once it's fully read does
      // scrolling continue on to slide the track to the next card.
      mm.add("(max-width: 860px)", () => {
        gsap.set(cards, {
          opacity: (i) => (i === 0 ? 1 : 0.25),
          scale: (i) => (i === 0 ? 1 : 0.92),
        });
        active = 0;

        const HORIZONTAL_STEP = 350; // scroll "weight" given to each card-to-card slide

        const tl = gsap.timeline();
        const transitions = []; // {start, end} time ranges spent sliding between cards
        const focusStarts = [0]; // time at which each card becomes the focused one

        const BOTTOM_BUFFER = 220; // extra breathing room so the last line never sits flush on the clip edge

        cards.forEach((card, i) => {
          const inner = card.querySelector(".exp__card-inner");
          const maxScroll = () => {
            const raw = inner.scrollHeight - card.clientHeight;
            return raw > 0 ? raw + BOTTOM_BUFFER : 0;
          };
          const readDistance = Math.max(maxScroll(), 40);

          tl.to(inner, { y: () => -maxScroll(), ease: "none", duration: readDistance });

          if (i < COUNT - 1) {
            const start = tl.duration();
            tl.to(track.current, {
              x: () => -(i + 1) * track.current.parentElement.offsetWidth,
              ease: "none",
              duration: HORIZONTAL_STEP,
            });
            transitions.push({ start, end: start + HORIZONTAL_STEP });
            focusStarts.push(start + HORIZONTAL_STEP / 2);
          }
        });

        const totalDuration = tl.duration();

        const st = ScrollTrigger.create({
          animation: tl,
          trigger: section.current,
          start: "top top",
          end: () => `+=${totalDuration}`,
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: (value) => {
            const t = value * totalDuration;
            for (const zone of transitions) {
              if (t > zone.start && t < zone.end) {
                const mid = (zone.start + zone.end) / 2;
                return (t < mid ? zone.start : zone.end) / totalDuration;
              }
            }
            return value;
          },
          onUpdate: (self) => {
            const t = self.progress * totalDuration;
            let idx = 0;
            for (let i = focusStarts.length - 1; i >= 0; i--) {
              if (t >= focusStarts[i]) {
                idx = i;
                break;
              }
            }
            focus(idx);
          },
        });

        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section id="experience" className="section exp" ref={section}>
      <div className="exp__viewport">
        <div className="container exp__head">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <span className="section-index">02</span>
          </div>

          <div className="exp__headline">
            <h2>
              Five roles, one constant: <span className="accent">ship it. then make it faster.</span>
            </h2>
            <p className="exp__hint mono">scroll to step through →</p>
          </div>
        </div>

        <div className="exp__track" ref={track}>
          {experience.map((job, i) => (
            <article className="exp__card" key={job.id}>
              <div className="exp__card-inner">
                <span className="exp__card-watermark mono" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="exp__card-meta">
                  <span className="mono exp__card-dates">
                    {job.start} — {job.end}
                    {job.current && <span className="exp__live" aria-hidden="true" />}
                  </span>
                  <h3 className="exp__card-role">{job.role}</h3>
                  <p className="exp__card-company mono">{job.company}</p>

                  <div className="exp__card-stack">
                    {job.stack.map((s) => (
                      <span className="tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="exp__card-content">
                  {job.summary && <p className="exp__card-summary">{job.summary}</p>}
                  {job.bullets.length > 0 && (
                    <ul className="exp__card-bullets">
                      {job.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {!job.summary && job.bullets.length === 0 && (
                    <p className="exp__card-summary exp__card-incoming">Just getting started check back soon.</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
