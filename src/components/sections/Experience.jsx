import { useRef } from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import { LuBriefcase, LuBuilding2, LuCalendar, LuCheck, LuMapPin } from "react-icons/lu";
import { EXPERIENCE_TIMELINE } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });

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
          <Motion.div
            aria-hidden="true"
            style={{
              scaleY: lineScaleY,
              background:
                "linear-gradient(180deg, var(--accent-primary), var(--accent-secondary), var(--accent-highlight))",
            }}
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full origin-top"
          />

          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <Motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-6 w-4 h-4 rounded-full border-4 flex items-center justify-center"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  borderColor: "var(--bg-main)",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full animate-soft-ping"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                />
              </span>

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
                          className="font-mono-code inline-flex items-center gap-1 text-xs"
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
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
