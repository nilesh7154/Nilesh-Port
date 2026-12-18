import { useRef } from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import { LuAward, LuBookOpen, LuBuilding2, LuCalendar, LuGraduationCap } from "react-icons/lu";
import { EDUCATION_TIMELINE } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });

  return (
    <section
      id="education"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Bachelor of Engineering (B.E.) in Computer Science & Engineering along with 12th (HSC) and 10th (SSC) academic milestones."
        />

        <div ref={timelineRef} className="relative pl-7 sm:pl-10 space-y-6">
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

          {EDUCATION_TIMELINE.map((edu, idx) => (
            <Motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-7 w-4 h-4 rounded-full border-4 flex items-center justify-center"
                style={{
                  backgroundColor: edu.priority
                    ? "var(--accent-primary)"
                    : "var(--accent-highlight)",
                  borderColor: "var(--bg-secondary)",
                }}
              >
                {edu.priority && (
                  <span
                    className="absolute inset-0 rounded-full animate-soft-ping"
                    style={{ backgroundColor: "var(--accent-primary)" }}
                  />
                )}
              </span>

              <SpotlightCard
                hoverLift
                as="article"
                className={`group ${edu.priority ? "p-7 sm:p-8" : "p-5 sm:p-6"}`}
                style={{
                  borderColor: edu.priority
                    ? "var(--accent-primary)"
                    : "var(--border-subtle)",
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <span
                      className="p-3 rounded-xl border shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: edu.priority
                          ? "var(--accent-primary)"
                          : "var(--accent-highlight)",
                      }}
                    >
                      <LuGraduationCap className={edu.priority ? "text-2xl" : "text-xl"} />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className="font-mono-code text-xs px-2.5 py-0.5 rounded-full border font-medium"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--border-subtle)",
                            color: edu.priority
                              ? "var(--accent-primary)"
                              : "var(--accent-highlight)",
                          }}
                        >
                          {edu.level}
                        </span>

                        <span
                          className="font-mono-code inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full border"
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <LuCalendar className="text-xs" />
                          <span>{edu.duration}</span>
                        </span>

                        {edu.stream && (
                          <span
                            className="font-mono-code inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: "var(--bg-secondary)",
                              borderColor: "var(--border-subtle)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            <LuBookOpen className="text-xs" />
                            <span>{edu.stream}</span>
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-heading font-bold ${
                          edu.priority ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                        }`}
                        style={{ color: "var(--text-primary)" }}
                      >
                        {edu.degree}
                      </h3>

                      <p
                        className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium mt-1.5"
                        style={{ color: "var(--accent-primary)" }}
                      >
                        <LuBuilding2 className="text-sm shrink-0" />
                        <span>{edu.institute}</span>
                      </p>

                      <p
                        className="text-xs sm:text-sm mt-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {edu.university}
                      </p>

                      {edu.highlights && (
                        <p
                          className="text-xs sm:text-sm mt-3 leading-relaxed max-w-2xl"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {edu.highlights}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className="sm:text-right shrink-0 px-4 py-3 rounded-xl border self-start sm:self-center min-w-[140px]"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <span
                      className="font-mono-code text-[11px] uppercase tracking-wider block"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Result
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-heading font-bold text-base sm:text-lg mt-0.5"
                      style={{ color: "var(--accent-highlight)" }}
                    >
                      <LuAward className="text-base shrink-0" />
                      {edu.score}
                    </span>
                    {edu.subScore && (
                      <span
                        className="font-mono-code text-xs block mt-0.5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {edu.subScore}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
