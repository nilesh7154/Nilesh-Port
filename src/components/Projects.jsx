import { useState } from "react";
import { FaExternalLinkAlt, FaGithub, FaLayerGroup, FaStar } from "react-icons/fa";
import { PROJECTS } from "../data/portfolioData";

const CATEGORIES = ["All", "Full Stack Java", "Frontend / React", "Core Java & Web"];

const PREVIEW_THEME_STYLES = {
  cyan: "from-cyan-950 via-gray-900 to-sky-950 border-cyan-500/40",
  indigo: "from-indigo-950 via-gray-900 to-slate-900 border-indigo-500/40",
};

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="w-full h-52 sm:h-56 overflow-hidden rounded-lg mb-4 shadow-lg border border-gray-700/70 bg-gray-900">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
    );
  }

  const themeClass =
    PREVIEW_THEME_STYLES[project.previewTheme] || PREVIEW_THEME_STYLES.cyan;

  return (
    <div
      className={`w-full h-52 sm:h-56 rounded-lg mb-4 p-5 bg-gradient-to-br ${themeClass} border flex flex-col justify-between shadow-lg`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-950/70 text-cyan-300 border border-cyan-500/30">
          <FaLayerGroup />
          {project.category}
        </span>
        {project.liveUrl && (
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Live Deployed
          </span>
        )}
      </div>

      <div className="text-lg sm:text-xl font-bold text-white leading-snug">
        {project.title}
      </div>

      {project.previewMetrics && (
        <div className="flex flex-wrap gap-2">
          {project.previewMetrics.map((metric) => (
            <span
              key={metric}
              className="text-xs px-2.5 py-1 rounded-md bg-gray-950/75 text-cyan-200 border border-cyan-500/25 font-medium"
            >
              {metric}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="project"
      className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6 tracking-wide text-center underline decoration-cyan-400 underline-offset-8 text-white">
          Projects
        </h2>

        <p className="italic text-gray-400 mb-8 text-center max-w-3xl mx-auto">
          Full-stack Java, Spring Boot, React.js, and Core Java projects focused on
          real-world workflows, security, concurrency safety, and clean UI.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                selectedCategory === category
                  ? "bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/25"
                  : "bg-gray-900/70 border-gray-700 text-gray-300 hover:border-cyan-500/60 hover:text-cyan-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col bg-gray-800/60 backdrop-blur-md rounded-xl p-6 border border-cyan-600/80
              shadow-[0_4px_22px_rgba(0,255,255,0.2)] hover:shadow-[0_0_36px_rgba(0,255,255,0.45)]
              transition-all duration-300 hover:-translate-y-1"
            >
              <ProjectPreview project={project} />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-sky-300 bg-sky-950/60 border border-sky-500/30 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 bg-amber-950/50 border border-amber-500/40 px-2.5 py-0.5 rounded-full">
                    <FaStar className="text-[10px]" />
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-xl font-semibold text-cyan-300 mb-2">
                {project.title}
              </h3>

              <p className="text-gray-300 text-sm sm:text-base mb-4 flex-grow leading-relaxed">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="bg-cyan-900/30 border border-cyan-700/40 text-cyan-200 text-xs font-semibold px-3 py-1 rounded-full select-none"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-700/70">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-100 text-sm font-semibold transition-colors"
                >
                  <FaGithub className="text-lg" />
                  {project.backendGithub ? "Frontend Repo" : "View on GitHub"}
                </a>

                {project.backendGithub && (
                  <a
                    href={project.backendGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-100 text-sm font-semibold transition-colors"
                  >
                    <FaGithub className="text-lg" />
                    Backend Repo
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-600/25 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-600 hover:text-white text-sm font-semibold transition-all"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
