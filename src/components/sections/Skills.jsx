import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FaCode, FaDatabase, FaJava, FaServer } from "react-icons/fa";
import {
  SiApachemaven,
  SiAxios,
  SiBootstrap,
  SiCss3,
  SiEclipseide,
  SiGit,
  SiGithub,
  SiHibernate,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJson,
  SiJunit5,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedux,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  LuArrowRight,
  LuCpu,
  LuLayers,
  LuShieldCheck,
  LuWrench,
} from "react-icons/lu";
import { ARCHITECTURE_FLOW, SKILL_CATEGORIES } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

const SKILL_ICONS = {
  java: { icon: FaJava, color: "#F59E0B" },
  springboot: { icon: SiSpringboot, color: "#2DD4BF" },
  spring: { icon: SiSpring, color: "#4ADE80" },
  security: { icon: SiSpringsecurity, color: "#34D399" },
  hibernate: { icon: SiHibernate, color: "#FBBF24" },
  jpa: { icon: FaDatabase, color: "#38BDF8" },
  jdbc: { icon: FaDatabase, color: "#8B5CF6" },
  servlet: { icon: FaServer, color: "#38BDF8" },
  api: { icon: FaServer, color: "#2DD4BF" },
  html: { icon: SiHtml5, color: "#F97316" },
  css: { icon: SiCss3, color: "#38BDF8" },
  javascript: { icon: SiJavascript, color: "#FACC15" },
  react: { icon: SiReact, color: "#38BDF8" },
  tailwind: { icon: SiTailwindcss, color: "#2DD4BF" },
  redux: { icon: SiRedux, color: "#8B5CF6" },
  axios: { icon: SiAxios, color: "#818CF8" },
  bootstrap: { icon: SiBootstrap, color: "#A855F7" },
  postgresql: { icon: SiPostgresql, color: "#38BDF8" },
  mysql: { icon: SiMysql, color: "#0EA5E9" },
  sql: { icon: FaDatabase, color: "#2DD4BF" },
  json: { icon: SiJson, color: "#FBBF24" },
  git: { icon: SiGit, color: "#F97316" },
  github: { icon: SiGithub, color: "var(--text-primary)" },
  maven: { icon: SiApachemaven, color: "#F43F5E" },
  postman: { icon: SiPostman, color: "#FB923C" },
  intellij: { icon: SiIntellijidea, color: "#EC4899" },
  vscode: { icon: VscVscode, color: "#38BDF8" },
  eclipse: { icon: SiEclipseide, color: "#8B5CF6" },
  junit: { icon: SiJunit5, color: "#2DD4BF" },
  mockito: { icon: LuShieldCheck, color: "#38BDF8" },
  oop: { icon: LuLayers, color: "#8B5CF6" },
  dsa: { icon: LuCpu, color: "#38BDF8" },
  collections: { icon: FaCode, color: "#2DD4BF" },
  exception: { icon: LuWrench, color: "#F59E0B" },
  mvc: { icon: LuLayers, color: "#38BDF8" },
  dbms: { icon: FaDatabase, color: "#8B5CF6" },
};

const FILTER_TABS = [
  { id: "all", label: "All Categories" },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.shortLabel })),
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const [hoveredSkill, setHoveredSkill] = useState(
    SKILL_CATEGORIES[0].skills[0]
  );
  const [activeNodeId, setActiveNodeId] = useState(ARCHITECTURE_FLOW[0].id);

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeTab);

  const activeNode =
    ARCHITECTURE_FLOW.find((n) => n.id === activeNodeId) || ARCHITECTURE_FLOW[0];

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-main)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Skills & Full-Stack Architecture"
          subtitle="Verified engineering toolkit organized by domain, paired with an interactive view of how my React and Spring Boot applications handle requests end-to-end."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer transition"
                style={{
                  borderColor: active ? "transparent" : "var(--border-subtle)",
                  color: active ? "#070B14" : "var(--text-secondary)",
                  backgroundColor: active ? "transparent" : "var(--card-glass)",
                }}
              >
                {active && (
                  <Motion.span
                    layoutId="skillsFilterIndicator"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                    }}
                  />
                )}
                <span className="relative z-10 font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Engineering Note Inspector */}
        <div
          className="max-w-3xl mx-auto mb-10 px-4 py-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm overflow-hidden"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <AnimatePresence mode="wait">
            <Motion.div
              key={hoveredSkill.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="flex flex-wrap items-center justify-between gap-2 w-full"
            >
              <span className="font-mono-code font-semibold" style={{ color: "var(--accent-primary)" }}>
                {hoveredSkill.name}:
              </span>
              <span className="flex-1 min-w-[220px]" style={{ color: "var(--text-secondary)" }}>
                {hoveredSkill.note}
              </span>
            </Motion.div>
          </AnimatePresence>
        </div>

        {/* Skills Bento Grid */}
        <Motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <Motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={
                  visibleCategories.length === 1 || category.id === "backend"
                    ? "md:col-span-2"
                    : ""
                }
              >
                <SpotlightCard className="p-6 h-full">
                  <div className="mb-5">
                    <h3
                      className="font-heading text-xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {category.label}
                    </h3>
                    <p
                      className="text-xs sm:text-sm mt-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {category.description}
                    </p>
                  </div>

                  <div
                    className={`grid gap-3 ${
                      visibleCategories.length === 1 || category.id === "backend"
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {category.skills.map((skill) => {
                      const entry = SKILL_ICONS[skill.iconKey] || {
                        icon: FaCode,
                        color: "var(--accent-primary)",
                      };
                      const Icon = entry.icon;
                      const isSelected = hoveredSkill.name === skill.name;

                      return (
                        <Motion.button
                          key={skill.name}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onFocus={() => setHoveredSkill(skill)}
                          onClick={() => setHoveredSkill(skill)}
                          className="group text-left p-3.5 rounded-xl border transition-colors duration-200 cursor-pointer"
                          style={{
                            backgroundColor: isSelected
                              ? "var(--bg-elevated)"
                              : "var(--bg-secondary)",
                            borderColor: isSelected
                              ? "var(--accent-primary)"
                              : "var(--border-subtle)",
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              className="text-xl shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                              style={{ color: entry.color }}
                            />
                            <span
                              className="text-sm font-semibold"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {skill.name}
                            </span>
                          </div>
                          <p
                            className="text-xs mt-1.5 line-clamp-2 leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {skill.note}
                          </p>
                        </Motion.button>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* Interactive System Architecture Visualization */}
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <span
                className="font-mono-code text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-highlight)" }}
              >
                Interactive System Architecture
              </span>
              <h3
                className="font-heading text-2xl font-bold mt-1"
                style={{ color: "var(--text-primary)" }}
              >
                Full-Stack Request Lifecycle
              </h3>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                Hover or select any layer below to inspect how requests travel across my Java
                Spring Boot + React applications.
              </p>
            </div>
            <span
              className="font-mono-code text-xs px-3 py-1.5 rounded-lg border self-start"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-primary)",
              }}
            >
              React → REST API → Spring Boot → JPA → SQL
            </span>
          </div>

          {/* Pipeline Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-stretch">
            {ARCHITECTURE_FLOW.map((node, index) => {
              const active = node.id === activeNode.id;
              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onFocus={() => setActiveNodeId(node.id)}
                    onClick={() => setActiveNodeId(node.id)}
                    className="relative w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between overflow-hidden"
                    style={{
                      backgroundColor: active
                        ? "var(--bg-elevated)"
                        : "var(--bg-secondary)",
                      borderColor: active
                        ? "var(--accent-primary)"
                        : "var(--border-subtle)",
                    }}
                  >
                    {active && (
                      <Motion.span
                        layoutId="archActiveNodeRing"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl border-2"
                        style={{ borderColor: "var(--accent-primary)" }}
                      />
                    )}
                    <div className="relative z-10">
                      <span
                        className="font-mono-code text-[11px] font-semibold"
                        style={{
                          color: active
                            ? "var(--accent-highlight)"
                            : "var(--text-muted)",
                        }}
                      >
                        {node.step}
                      </span>
                      <div
                        className="font-heading font-bold text-sm mt-1"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {node.name}
                      </div>
                    </div>
                    <div
                      className="relative z-10 font-mono-code text-[11px] mt-2 leading-snug"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      {node.tech}
                    </div>
                  </button>

                  {index < ARCHITECTURE_FLOW.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center -mr-2.5 pl-0.5 z-20 pointer-events-none"
                    >
                      <LuArrowRight
                        className="text-sm"
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Animated flow bar */}
          <div
            aria-hidden="true"
            className="relative h-1 w-full rounded-full overflow-hidden my-6"
            style={{ backgroundColor: "var(--bg-secondary)" }}
          >
            <div
              className="h-full w-1/3 rounded-full animate-data-pulse"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-secondary), transparent)",
              }}
            />
          </div>

          {/* Layer Detail Readout */}
          <div
            className="p-5 rounded-xl border overflow-hidden"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <AnimatePresence mode="wait">
              <Motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-8 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono-code text-xs px-2.5 py-0.5 rounded-md font-semibold"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      Layer {activeNode.step} · {activeNode.name}
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--accent-highlight)" }}
                    >
                      {activeNode.role}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {activeNode.details}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-wrap md:justify-end gap-1.5">
                  {activeNode.projects.map((proj) => (
                    <span
                      key={proj}
                      className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg border"
                      style={{
                        backgroundColor: "var(--bg-card)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
