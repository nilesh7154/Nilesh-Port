import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  FaJava,
  FaCode,
  FaServer,
  FaDatabase,
  FaShieldAlt,
  FaLaptopCode,
  FaCogs,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiSpring,
  SiSpringsecurity,
  SiHibernate,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiRedux,
  SiAxios,
  SiMysql,
  SiPostgresql,
  SiJson,
  SiGit,
  SiGithub,
  SiPostman,
  SiApachemaven,
  SiJunit5,
  SiIntellijidea,
  SiEclipseide,
} from "react-icons/si";
import {
  CORE_CONCEPTS,
  INTERESTS,
  PROFESSIONAL_SKILLS,
  SKILL_CATEGORIES,
} from "../data/portfolioData";
import { AmbientBackdrop, SectionHeading } from "./MotionPrimitives";

const ICON_MAP = {
  java: { icon: FaJava, color: "text-orange-400" },
  springboot: { icon: SiSpringboot, color: "text-emerald-400" },
  spring: { icon: SiSpring, color: "text-green-400" },
  security: { icon: SiSpringsecurity, color: "text-emerald-300" },
  hibernate: { icon: SiHibernate, color: "text-amber-300" },
  api: { icon: FaServer, color: "text-cyan-300" },
  react: { icon: SiReact, color: "text-sky-400" },
  javascript: { icon: SiJavascript, color: "text-yellow-400" },
  html: { icon: SiHtml5, color: "text-orange-500" },
  css: { icon: SiCss3, color: "text-blue-400" },
  tailwind: { icon: SiTailwindcss, color: "text-cyan-400" },
  bootstrap: { icon: SiBootstrap, color: "text-purple-400" },
  redux: { icon: SiRedux, color: "text-violet-400" },
  axios: { icon: SiAxios, color: "text-indigo-400" },
  sql: { icon: FaDatabase, color: "text-cyan-300" },
  mysql: { icon: SiMysql, color: "text-sky-400" },
  postgresql: { icon: SiPostgresql, color: "text-blue-400" },
  json: { icon: SiJson, color: "text-amber-300" },
  git: { icon: SiGit, color: "text-orange-500" },
  github: { icon: SiGithub, color: "text-gray-100" },
  postman: { icon: SiPostman, color: "text-orange-400" },
  maven: { icon: SiApachemaven, color: "text-red-400" },
  junit: { icon: SiJunit5, color: "text-emerald-400" },
  intellij: { icon: SiIntellijidea, color: "text-pink-400" },
  eclipse: { icon: SiEclipseide, color: "text-indigo-400" },
  vscode: { icon: FaLaptopCode, color: "text-sky-400" },
  default: { icon: FaCode, color: "text-cyan-300" },
};

const FILTER_TABS = [
  { id: "all", label: "All Skills" },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.filterLabel })),
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative min-h-screen px-6 py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Core Expertise"
          subtitle="Full-stack Java and React.js toolkit focused on Spring Boot microservices, REST APIs, relational databases, clean frontend state management, and automated testing."
        />

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-gray-950"
                    : "text-gray-300 hover:text-cyan-300 bg-gray-900/70 border border-white/10"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="skillsTabPill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Technical Skill Category Cards */}
        <Motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((section, idx) => (
              <Motion.div
                key={section.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl p-6 sm:p-7 bg-gray-800/50 border border-cyan-500/50 shadow-[0_4px_25px_rgba(6,182,212,0.18)] hover:shadow-[0_0_38px_rgba(6,182,212,0.42)] transition-shadow backdrop-blur-md"
              >
                <h3 className="text-xl font-bold text-cyan-300 mb-5 flex items-center gap-2">
                  <FaCogs className="text-cyan-400" />
                  {section.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {section.skills.map((skill) => {
                    const entry = ICON_MAP[skill.iconKey] || ICON_MAP.default;
                    const Icon = entry.icon;
                    return (
                      <Motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.04, x: 4 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-900/75 border border-cyan-500/30 hover:border-cyan-400 text-gray-200 font-medium transition-colors"
                      >
                        <Icon className={`text-2xl shrink-0 ${entry.color}`} />
                        <span className="text-sm">{skill.name}</span>
                      </Motion.div>
                    );
                  })}
                </div>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* Core Concepts + Soft Skills + Interests */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-6 bg-gray-800/50 border border-cyan-500/40 backdrop-blur-md"
          >
            <h3 className="text-lg font-bold text-cyan-300 mb-4 flex items-center gap-2">
              <FaShieldAlt className="text-cyan-400" />
              Core CS Concepts
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {CORE_CONCEPTS.map((concept) => (
                <Motion.span
                  key={concept}
                  whileHover={{ scale: 1.06 }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-950/70 border border-cyan-500/35 text-cyan-200"
                >
                  {concept}
                </Motion.span>
              ))}
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl p-6 bg-gray-800/50 border border-cyan-500/40 backdrop-blur-md"
          >
            <h3 className="text-lg font-bold text-cyan-300 mb-4">
              Professional Skills
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PROFESSIONAL_SKILLS.map((skill) => (
                <Motion.span
                  key={skill.name}
                  whileHover={{ scale: 1.06 }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gray-900/80 border border-cyan-500/35 text-gray-200"
                >
                  <span className="mr-1.5">{skill.badge}</span>
                  {skill.name}
                </Motion.span>
              ))}
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="rounded-2xl p-6 bg-gray-800/50 border border-cyan-500/40 backdrop-blur-md"
          >
            <h3 className="text-lg font-bold text-cyan-300 mb-4">
              Interests &amp; Focus
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {INTERESTS.map((interest) => (
                <Motion.span
                  key={interest.name}
                  whileHover={{ scale: 1.06 }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gray-900/80 border border-sky-500/35 text-sky-200"
                >
                  <span className="mr-1.5">{interest.badge}</span>
                  {interest.name}
                </Motion.span>
              ))}
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
