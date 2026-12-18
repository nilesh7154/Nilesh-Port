import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaServer,
  FaHospitalUser,
  FaUsersCog,
} from "react-icons/fa";
import { PROJECTS } from "../data/portfolioData";
import { AmbientBackdrop, SectionHeading } from "./MotionPrimitives";

const PROJECT_CATEGORIES = [
  "All",
  "Full Stack Java",
  "Frontend / React",
  "Core Java & Web",
];

function ArchitecturePreview({ project }) {
  const isMedi = project.previewTheme === "cyan";
  const Icon = isMedi ? FaHospitalUser : FaUsersCog;

  return (
    <div
      className={`relative w-full h-52 sm:h-56 overflow-hidden rounded-xl mb-5 border ${
        isMedi
          ? "bg-gradient-to-br from-cyan-950 via-gray-900 to-sky-950 border-cyan-500/40"
          : "bg-gradient-to-br from-indigo-950 via-gray-900 to-cyan-950 border-indigo-500/40"
      } p-5 flex flex-col justify-between shadow-inner`}
    >
      <Motion.div
        animate={{ x: ["-120%", "140%"] }}
        transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] pointer-events-none"
      />

      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 bg-black/40 px-3 py-1 rounded-full border border-cyan-500/30">
          <FaServer className="text-[11px]" />
          Full Stack Architecture
        </span>
        <span className="p-2.5 rounded-xl bg-white/10 text-cyan-300 text-xl">
          <Icon />
        </span>
      </div>

      <div>
        <p className="text-base sm:text-lg font-bold text-white leading-snug">
          {project.title}
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {project.previewMetrics?.map((metric) => (
            <span
              key={metric}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/45 border border-white/15 text-cyan-200"
            >
              {metric}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="project"
      className="relative py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Portfolio Showcase"
          title="Featured Projects"
          subtitle="Full-stack Java, Spring Boot, React.js, and database-driven applications built with clean RESTful architecture, security, and automated testing."
        />

        {/* Animated Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-gray-950"
                    : "text-gray-300 hover:text-cyan-300 bg-gray-900/75 border border-white/10"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <Motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <Motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="group bg-gray-800/60 backdrop-blur-md rounded-2xl p-6 border border-cyan-500/50 shadow-[0_4px_25px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-shadow duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Image or Architecture Preview */}
                  {project.image ? (
                    <div className="relative w-full h-52 sm:h-56 overflow-hidden rounded-xl mb-5 border border-white/10 shadow-lg">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>
                  ) : (
                    <ArchitecturePreview project={project} />
                  )}

                  {/* Category & Featured Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-500/35">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        <FaStar className="text-[10px]" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <ul className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="bg-cyan-950/70 border border-cyan-500/30 text-cyan-200 text-xs font-medium px-3 py-1 rounded-full select-none"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 font-semibold transition-colors"
                  >
                    <FaGithub className="text-base" />
                    {project.backendGithub ? "Frontend Code" : "View on GitHub"}
                  </a>

                  {project.backendGithub && (
                    <a
                      href={project.backendGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-sky-300 hover:text-sky-200 font-semibold transition-colors"
                    >
                      <FaGithub className="text-base" />
                      Backend Code
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-400/40 text-emerald-200 transition"
                    >
                      Live Demo <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
        </Motion.div>
      </div>
    </section>
  );
}
