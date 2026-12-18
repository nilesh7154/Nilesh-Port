import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaJava, FaDatabase, FaServer, FaCode } from "react-icons/fa";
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
import { VscVscode } from "react-icons/vsc";
import {
  CORE_CONCEPTS,
  INTERESTS,
  PROFESSIONAL_SKILLS,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

const SKILL_ICON_MAP = {
  java: { Icon: FaJava, color: "text-[#f89820]" },
  springboot: { Icon: SiSpringboot, color: "text-[#6db33f]" },
  spring: { Icon: SiSpring, color: "text-[#6db33f]" },
  security: { Icon: SiSpringsecurity, color: "text-[#6db33f]" },
  hibernate: { Icon: SiHibernate, color: "text-[#bcae79]" },
  api: { Icon: FaServer, color: "text-cyan-400" },
  react: { Icon: SiReact, color: "text-[#61dafb]" },
  javascript: { Icon: SiJavascript, color: "text-[#f7df1e]" },
  html: { Icon: SiHtml5, color: "text-[#e34f26]" },
  css: { Icon: SiCss3, color: "text-[#1572b6]" },
  tailwind: { Icon: SiTailwindcss, color: "text-[#38bdf8]" },
  bootstrap: { Icon: SiBootstrap, color: "text-[#a855f7]" },
  redux: { Icon: SiRedux, color: "text-[#9b6dff]" },
  axios: { Icon: SiAxios, color: "text-[#60a5fa]" },
  sql: { Icon: FaDatabase, color: "text-sky-400" },
  mysql: { Icon: SiMysql, color: "text-[#4479a1]" },
  postgresql: { Icon: SiPostgresql, color: "text-[#60a5fa]" },
  json: { Icon: SiJson, color: "text-amber-400" },
  git: { Icon: SiGit, color: "text-[#f05032]" },
  github: { Icon: SiGithub, color: "text-gray-200" },
  postman: { Icon: SiPostman, color: "text-[#ff6c37]" },
  maven: { Icon: SiApachemaven, color: "text-[#e11d48]" },
  junit: { Icon: SiJunit5, color: "text-[#25a162]" },
  intellij: { Icon: SiIntellijidea, color: "text-[#fb7185]" },
  eclipse: { Icon: SiEclipseide, color: "text-[#a855f7]" },
  vscode: { Icon: VscVscode, color: "text-[#38bdf8]" },
};

function BadgeCard({ title, items }) {
  return (
    <div className="rounded-xl p-6 bg-gray-800/50 border border-cyan-600/80 shadow-[0_4px_24px_rgba(0,255,255,0.18)] backdrop-blur-md">
      <h3 className="text-xl font-semibold text-cyan-300 mb-5 text-center">
        {title}
      </h3>
      <div className="flex flex-wrap justify-center gap-3">
        {items.map((item) => (
          <Motion.span
            whileHover={{ scale: 1.06 }}
            key={item.name}
            className="px-4 py-2 rounded-full border border-cyan-600/70 bg-gray-900/60 text-cyan-200 font-medium text-sm transition-colors hover:border-cyan-400"
          >
            <span className="mr-2">{item.badge}</span>
            {item.name}
          </Motion.span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === activeFilter);

  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 underline decoration-cyan-400 underline-offset-8 text-white">
          Skills &amp; Tech Stack
        </h2>

        <p className="italic text-gray-300 leading-relaxed text-center mb-10 max-w-4xl mx-auto">
          Full-stack Java &amp; React engineering stack across backend APIs,
          Spring Security, relational databases, responsive UI design, and
          automated testing.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
              activeFilter === "all"
                ? "bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/25"
                : "bg-gray-900/70 border-gray-700 text-gray-300 hover:border-cyan-500/60 hover:text-cyan-300"
            }`}
          >
            All Skills
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                activeFilter === category.id
                  ? "bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/25"
                  : "bg-gray-900/70 border-gray-700 text-gray-300 hover:border-cyan-500/60 hover:text-cyan-300"
              }`}
            >
              {category.filterLabel}
            </button>
          ))}
        </div>

        {/* Technical Skill Categories */}
        <div
          className={`grid gap-8 ${
            visibleCategories.length === 1
              ? "grid-cols-1 max-w-3xl mx-auto"
              : "grid-cols-1 lg:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => (
            <Motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="rounded-xl p-6 bg-gray-800/50 border border-cyan-600/80 shadow-[0_4px_24px_rgba(0,255,255,0.18)] hover:shadow-[0_0_36px_rgba(0,255,255,0.35)] transition-shadow backdrop-blur-md"
            >
              <h3 className="text-xl font-semibold text-cyan-300 mb-6 text-center">
                {category.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {category.skills.map((skill) => {
                  const iconMeta = SKILL_ICON_MAP[skill.iconKey] || {
                    Icon: FaCode,
                    color: "text-cyan-400",
                  };
                  const { Icon, color } = iconMeta;

                  return (
                    <Motion.div
                      whileHover={{ scale: 1.03 }}
                      key={skill.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-900/60 border border-cyan-600/40 text-gray-100 font-medium hover:border-cyan-400 transition-colors"
                    >
                      <Icon className={`text-2xl shrink-0 ${color}`} />
                      <span className="text-sm sm:text-base">{skill.name}</span>
                    </Motion.div>
                  );
                })}
              </div>
            </Motion.div>
          ))}
        </div>

        {/* Core Computer Science Concepts */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="mt-10 rounded-xl p-6 bg-gray-800/50 border border-cyan-600/80 shadow-[0_4px_24px_rgba(0,255,255,0.18)] backdrop-blur-md"
        >
          <h3 className="text-xl font-semibold text-cyan-300 mb-5 text-center">
            Core Concepts &amp; Computer Science Fundamentals
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {CORE_CONCEPTS.map((concept) => (
              <span
                key={concept}
                className="px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-200 text-sm font-medium"
              >
                {concept}
              </span>
            ))}
          </div>
        </Motion.div>

        {/* Soft Skills & Interests */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <BadgeCard title="Professional Strengths" items={PROFESSIONAL_SKILLS} />
          <BadgeCard title="Engineering Interests" items={INTERESTS} />
        </div>
      </div>
    </section>
  );
}
