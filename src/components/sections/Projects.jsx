import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  LuCheck,
  LuExternalLink,
  LuLayers,
  LuServer,
  LuShieldCheck,
  LuStar,
  LuX,
} from "react-icons/lu";
import { PROJECTS } from "../../data/portfolioData";
import {
  EASE_PREMIUM,
  GSAP_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  SPRING_CONTROLLED,
  isCompactOrTouchDevice,
  supportsFinePointer,
} from "../../utils/motionConfig";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_CATEGORIES = [
  "All",
  "Full Stack Java",
  "Frontend / React",
  "Core Java & Web",
];

function ArchitecturalPreview({ project }) {
  return (
    <div
      className="relative w-full h-52 rounded-xl overflow-hidden border p-5 flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-elevated) 100%)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-code inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg border"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          <LuServer />
          <span>Full-Stack System</span>
        </span>
        <span
          className="font-mono-code text-[11px] px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: "var(--bg-card)",
            color: "var(--accent-highlight)",
          }}
        >
          {project.status}
        </span>
      </div>

      <div>
        <p
          className="font-heading font-bold text-lg leading-snug"
          style={{ color: "var(--text-primary)" }}
        >
          {project.shortTitle}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
          {project.category}
        </p>
      </div>

      {project.previewMetrics && (
        <div className="flex flex-wrap gap-1.5">
          {project.previewMetrics.map((metric) => (
            <span
              key={metric}
              className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {metric}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: MOTION_DURATION.modal, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl space-y-6"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="font-mono-code text-xs px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="font-mono-code text-xs px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      color: "var(--accent-highlight)",
                    }}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-heading text-2xl font-bold"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-xl border cursor-pointer hover:opacity-80"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <LuX />
              </button>
            </div>

            {project.image && (
              <div
                className="rounded-xl overflow-hidden border"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full max-h-72 object-cover object-top"
                />
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div
                className="p-4 rounded-xl border"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <h4
                  className="font-mono-code text-xs uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--accent-secondary)" }}
                >
                  Problem Statement
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.problem}
                </p>
              </div>
              <div
                className="p-4 rounded-xl border"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <h4
                  className="font-mono-code text-xs uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--accent-highlight)" }}
                >
                  Implemented Solution
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <h4
                className="font-heading font-bold text-base mb-2.5"
                style={{ color: "var(--text-primary)" }}
              >
                Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <LuCheck
                      className="mt-1 shrink-0"
                      style={{ color: "var(--accent-highlight)" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.caseStudy && (
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: "Architecture", value: project.caseStudy.architecture, icon: LuLayers },
                  { label: "Database & Persistence", value: project.caseStudy.database, icon: LuServer },
                  { label: "Security & Validation", value: project.caseStudy.security, icon: LuShieldCheck },
                  { label: "Engineering Quality", value: project.caseStudy.engineering, icon: LuStar },
                ].map((entry) => {
                  const Icon = entry.icon;
                  return (
                    <div
                      key={entry.label}
                      className="p-3.5 rounded-xl border"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1">
                        <Icon style={{ color: "var(--accent-primary)" }} />
                        <span>{entry.label}</span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {entry.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div>
              <h4 className="font-heading font-bold text-sm mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code text-xs px-3 py-1 rounded-full border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 pt-4 border-t"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <FaGithub />
                <span>{project.backendGithub ? "Frontend Repository" : "GitHub Repository"}</span>
              </a>

              {project.backendGithub && (
                <a
                  href={project.backendGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition hover:opacity-85"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <FaGithub />
                  <span>Backend Repository</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-950 transition hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                  }}
                >
                  <span>Live Demo</span>
                  <LuExternalLink />
                </a>
              )}
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const allowTilt =
    !prefersReducedMotion && supportsFinePointer() && !isCompactOrTouchDevice();

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return undefined;
    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray(".project-media-reveal");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 0% 8% 0% round 12px)", opacity: 0.7 },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            opacity: 1,
            duration: MOTION_DURATION.section,
            ease: GSAP_EASE.ui,
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, selectedCategory]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Engineering Showcase"
          title="Featured Projects & Case Studies"
          subtitle="Full-stack Java, Spring Boot, React.js, and relational database applications highlighting clean architecture, security, concurrency safety, and automated testing."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer transition"
                style={{
                  borderColor: active ? "transparent" : "var(--border-subtle)",
                  color: active ? "#070B14" : "var(--text-secondary)",
                  backgroundColor: active ? "transparent" : "var(--card-glass)",
                }}
              >
                {active && (
                  <Motion.span
                    layoutId="projectsFilterPill"
                    transition={SPRING_CONTROLLED.micro}
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                    }}
                  />
                )}
                <span className="relative z-10 font-semibold">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Bento Grid */}
        <Motion.div ref={gridRef} layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <Motion.div
                key={project.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: MOTION_DURATION.card,
                  delay: idx * MOTION_STAGGER.tight,
                  ease: EASE_PREMIUM,
                }}
                className={project.featured && selectedCategory === "All" && idx === 0 ? "md:col-span-2" : ""}
              >
                <SpotlightCard
                  as="article"
                  tilt={allowTilt}
                  className="p-6 h-full flex flex-col justify-between"
                >
                  <div
                    className={
                      project.featured && selectedCategory === "All" && idx === 0
                        ? "grid lg:grid-cols-12 gap-6 items-center"
                        : "space-y-4"
                    }
                  >
                    <div
                      className={`project-media-reveal ${
                        project.featured && selectedCategory === "All" && idx === 0
                          ? "lg:col-span-5"
                          : ""
                      }`}
                    >
                      {project.image ? (
                        <div
                          className="relative w-full h-52 rounded-xl overflow-hidden border group"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <img
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <ArchitecturalPreview project={project} />
                      )}
                    </div>

                    <div
                      className={`space-y-3 ${
                        project.featured && selectedCategory === "All" && idx === 0
                          ? "lg:col-span-7"
                          : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono-code text-[11px] font-medium px-2.5 py-1 rounded-full border"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--accent-primary)",
                          }}
                        >
                          {project.category}
                        </span>

                        <div className="flex items-center gap-2">
                          {project.featured && (
                            <span
                              className="inline-flex items-center gap-1 font-mono-code text-[11px] px-2.5 py-1 rounded-full border"
                              style={{
                                backgroundColor: "var(--bg-secondary)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--accent-secondary)",
                              }}
                            >
                              <LuStar className="text-xs" />
                              Featured
                            </span>
                          )}
                          <span
                            className="font-mono-code inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full"
                            style={{
                              backgroundColor: "var(--bg-secondary)",
                              color: "var(--accent-highlight)",
                            }}
                          >
                            {project.status === "Live Deployed" && (
                              <span className="relative flex w-1.5 h-1.5">
                                <span
                                  className="absolute inset-0 rounded-full animate-soft-ping"
                                  style={{ backgroundColor: "var(--accent-highlight)" }}
                                />
                                <span
                                  className="relative w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: "var(--accent-highlight)" }}
                                />
                              </span>
                            )}
                            {project.status}
                          </span>
                        </div>
                      </div>

                      <h3
                        className="font-heading text-xl font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.summary}
                      </p>

                      <ul className="space-y-1">
                        {project.highlights.slice(0, 3).map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-xs sm:text-sm"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <LuCheck
                              className="mt-1 shrink-0"
                              style={{ color: "var(--accent-highlight)" }}
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg border transition-colors duration-200 hover:border-[var(--accent-primary)]"
                            style={{
                              backgroundColor: "var(--bg-secondary)",
                              borderColor: "var(--border-subtle)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div
                    className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition hover:opacity-85 active:scale-[0.97]"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      Project Details
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/gh inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      <FaGithub className="text-sm transition-transform duration-200 group-hover/gh:scale-110" />
                      <span>{project.backendGithub ? "Frontend" : "GitHub"}</span>
                    </a>

                    {project.backendGithub && (
                      <a
                        href={project.backendGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/be inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
                        style={{ color: "var(--accent-secondary)" }}
                      >
                        <FaGithub className="text-sm transition-transform duration-200 group-hover/be:scale-110" />
                        <span>Backend</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shine group/live ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-950 transition hover:opacity-90 active:scale-[0.97]"
                        style={{
                          background:
                            "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                        }}
                      >
                        <span>Live Demo</span>
                        <LuExternalLink className="transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>
      </div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
