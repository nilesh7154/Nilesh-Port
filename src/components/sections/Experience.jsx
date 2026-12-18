import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { LuBriefcase, LuBuilding2, LuCalendar, LuCheck, LuMapPin } from "react-icons/lu";
import { EXPERIENCE_TIMELINE } from "../../data/portfolioData";
import { GSAP_EASE, MOTION_DURATION } from "../../utils/motionConfig";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);
  const railProgressRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (railProgressRef.current) {
        gsap.fromTo(
          railProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 78%",
              end: "bottom 62%",
              scrub: 0.45,
            },
          }
        );
      }

      const items = gsap.utils.toArray(".exp-timeline-item");
      items.forEach((item) => {
        const node = item.querySelector(".exp-timeline-node");
        const date = item.querySelector(".exp-timeline-date");
        const card = item.querySelector(".exp-timeline-card");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 84%",
            once: true,
          },
        });

        if (node) {
          tl.fromTo(
            node,
            { scale: 0.4, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: MOTION_DURATION.card,
              ease: GSAP_EASE.ui,
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (card) {
          tl.fromTo(
            card,
            { x: -18, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: MOTION_DURATION.section,
              ease: GSAP_EASE.ui,
              clearProps: "transform,opacity",
            },
            0.05
          );
        }

        if (date) {
          tl.fromTo(
            date,
            { opacity: 0, y: 6 },
            {
              opacity: 1,
              y: 0,
              duration: MOTION_DURATION.card,
              ease: GSAP_EASE.micro,
              clearProps: "transform,opacity",
            },
            0.14
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-main)" }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Practical Experience"
          title="Internships & Technical Training"
          subtitle="Hands-on Java development internship and structured full-stack engineering training building production-style REST APIs and React interfaces."
        />

        <div ref={containerRef} className="relative pl-7 sm:pl-10 space-y-8">
          {/* Timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full"
            style={{ backgroundColor: "var(--border-subtle)" }}
          />
          <div
            ref={railProgressRef}
            aria-hidden="true"
            style={{
              transform: prefersReducedMotion ? "scaleY(1)" : "scaleY(0)",
              background:
                "linear-gradient(180deg, var(--accent-primary), var(--accent-secondary), var(--accent-highlight))",
            }}
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full origin-top will-change-transform"
          />

          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.id} className="exp-timeline-item relative">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="exp-timeline-node absolute -left-[25px] sm:-left-[33px] top-6 w-4 h-4 rounded-full border-4 flex items-center justify-center"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  borderColor: "var(--bg-main)",
                }}
              >
                {!prefersReducedMotion && (
                  <span
                    className="absolute inset-0 rounded-full animate-soft-ping"
                    style={{ backgroundColor: "var(--accent-primary)" }}
                  />
                )}
              </span>

              <div className="exp-timeline-card">
                <SpotlightCard hoverLift as="article" className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className="font-mono-code inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--accent-highlight)",
                          }}
                        >
                          <LuBriefcase className="text-xs" />
                          <span>{item.type}</span>
                        </span>
                        {item.duration && (
                          <span
                            className="exp-timeline-date font-mono-code inline-flex items-center gap-1 text-xs"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <LuCalendar className="text-xs" />
                            <span>{item.duration}</span>
                          </span>
                        )}
                      </div>

                    <h3
                      className="font-heading text-xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.role}
                    </h3>

                    <div
                      className="flex flex-wrap items-center gap-3 mt-1 text-sm"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <LuBuilding2 className="text-sm" />
                        {item.organization}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <LuMapPin className="text-xs" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span
                    className="font-mono-code text-xs px-3 py-1.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {item.credentialNote}
                  </span>
                </div>

                <ul className="space-y-2 mb-5">
                  {item.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <LuCheck
                        className="mt-1 shrink-0"
                        style={{ color: "var(--accent-highlight)" }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-xs px-2.5 py-1 rounded-lg border"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
