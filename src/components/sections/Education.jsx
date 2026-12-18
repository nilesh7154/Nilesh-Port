import { motion as Motion } from "framer-motion";
import { LuAward, LuCalendar, LuGraduationCap } from "react-icons/lu";
import { EDUCATION_TIMELINE } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

export default function Education() {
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
          subtitle="Computer Science & Engineering degree foundation paired with strong science and analytical schooling."
        />

        <div className="grid gap-6">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <Motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className="p-3 rounded-xl border shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: edu.priority
                          ? "var(--accent-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <LuGraduationCap className={edu.priority ? "text-2xl" : "text-xl"} />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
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
                        {edu.priority && (
                          <span
                            className="font-mono-code text-xs px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: "var(--bg-elevated)",
                              color: "var(--accent-highlight)",
                            }}
                          >
                            Engineering Degree
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-heading font-bold ${
                          edu.priority ? "text-xl sm:text-2xl" : "text-lg"
                        }`}
                        style={{ color: "var(--text-primary)" }}
                      >
                        {edu.degree}
                      </h3>

                      <p
                        className="text-sm sm:text-base font-medium mt-1"
                        style={{ color: "var(--accent-primary)" }}
                      >
                        {edu.institute}
                      </p>
                      <p
                        className="text-xs sm:text-sm mt-0.5"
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
                    className="sm:text-right shrink-0 px-4 py-2.5 rounded-xl border self-start sm:self-center"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <span
                      className="font-mono-code text-xs uppercase tracking-wider block"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Score
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-heading font-bold text-base sm:text-lg mt-0.5"
                      style={{ color: "var(--accent-highlight)" }}
                    >
                      <LuAward className="text-base" />
                      {edu.score}
                    </span>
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
