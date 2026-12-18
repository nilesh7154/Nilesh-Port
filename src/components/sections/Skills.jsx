import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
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
import {
  EASE_PREMIUM,
  GSAP_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  SPRING_CONTROLLED,
} from "../../utils/motionConfig";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";
import Tooltip from "../common/Tooltip";

gsap.registerPlugin(ScrollTrigger);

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

function ArchitectureSvgCanvas({ nodes, activeNodeId, onSelectNode }) {
  const svgWrapRef = useRef(null);
  const reqPathRef = useRef(null);
  const resPathRef = useRef(null);
  const reqPacketRef = useRef(null);
  const resPacketRef = useRef(null);
  const [flowPaused, setFlowPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const reqGradId = `req-grad-${uid}`;
  const resGradId = `res-grad-${uid}`;

  // Aligns 1:1 with the 7 columns beneath on lg+ viewports
  const nodeCenters = nodes.map((_, i) => 80 + i * 160);
  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === activeNodeId)
  );
  const activeX = nodeCenters[activeIndex] ?? 80;

  useEffect(() => {
    if (prefersReducedMotion || !svgWrapRef.current) return undefined;

    let loopTl = null;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (!loopTl) return;
        if (isVisible && !flowPaused) {
          loopTl.play();
        } else {
          loopTl.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(svgWrapRef.current);

    const ctx = gsap.context(() => {
      // Draw forward & return paths cleanly on scroll entrance
      [reqPathRef.current, resPathRef.current].forEach((pathEl, idx) => {
        if (!pathEl || typeof pathEl.getTotalLength !== "function") return;
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: MOTION_DURATION.hero,
          delay: idx * 0.15,
          ease: GSAP_EASE.ui,
          scrollTrigger: {
            trigger: svgWrapRef.current,
            start: "top 86%",
            once: true,
          },
          onComplete: () => {
            pathEl.style.strokeDasharray = "none";
          },
        });
      });

      if (reqPacketRef.current && resPacketRef.current) {
        loopTl = gsap.timeline({ repeat: -1, paused: flowPaused || !isVisible });
        loopTl.fromTo(
          reqPacketRef.current,
          { attr: { cx: 80, cy: 38 }, opacity: 0 },
          {
            keyframes: [
              { attr: { cx: 120, cy: 38 }, opacity: 1, duration: 0.25 },
              { attr: { cx: 1000, cy: 38 }, opacity: 1, duration: 2.1, ease: "none" },
              { attr: { cx: 1040, cy: 38 }, opacity: 0, duration: 0.25 },
            ],
          },
          0
        );
        loopTl.fromTo(
          resPacketRef.current,
          { attr: { cx: 1040, cy: 78 }, opacity: 0 },
          {
            keyframes: [
              { attr: { cx: 1000, cy: 78 }, opacity: 1, duration: 0.25 },
              { attr: { cx: 120, cy: 78 }, opacity: 1, duration: 2.1, ease: "none" },
              { attr: { cx: 80, cy: 78 }, opacity: 0, duration: 0.25 },
            ],
          },
          1.3
        );
      }
    }, svgWrapRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion, flowPaused]);

  return (
    <div ref={svgWrapRef} className="hidden lg:block mb-4">
      <div className="flex items-center justify-between gap-4 mb-2 px-1">
        <div className="flex items-center gap-4 text-[11px] font-mono-code">
          <span className="inline-flex items-center gap-1.5" style={{ color: "var(--accent-primary)" }}>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--accent-primary)" }}
            />
            HTTP Request Pipeline →
          </span>
          <span className="inline-flex items-center gap-1.5" style={{ color: "var(--accent-highlight)" }}>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--accent-highlight)" }}
            />
            ← Response / SQL Commit
          </span>
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setFlowPaused((prev) => !prev)}
            className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer transition hover:opacity-85"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {flowPaused ? "Resume Signal" : "Pause Signal"}
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 1120 104"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Interactive full-stack request and response pipeline diagram"
      >
        <defs>
          <linearGradient id={reqGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-primary)" />
            <stop offset="55%" stopColor="var(--accent-secondary)" />
            <stop offset="100%" stopColor="var(--accent-highlight)" />
          </linearGradient>
          <linearGradient id={resGradId} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-highlight)" />
            <stop offset="100%" stopColor="var(--accent-primary)" />
          </linearGradient>
        </defs>

        {/* Base guide tracks */}
        <line
          x1="80"
          y1="38"
          x2="1040"
          y2="38"
          stroke="var(--border-subtle)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <line
          x1="80"
          y1="78"
          x2="1040"
          y2="78"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
          opacity="0.7"
        />

        {/* Scroll-drawn forward request path */}
        <path
          ref={reqPathRef}
          d="M 80 38 L 1040 38"
          fill="none"
          stroke={`url(#${reqGradId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Active partial highlight up to selected layer */}
        <line
          x1="80"
          y1="38"
          x2={activeX}
          y2="38"
          stroke="var(--accent-primary)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Scroll-drawn return response loop */}
        <path
          ref={resPathRef}
          d="M 1040 38 Q 1084 58 1040 78 L 80 78 Q 36 58 80 38"
          fill="none"
          stroke={`url(#${resGradId})`}
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Animated data packets */}
        {!prefersReducedMotion && (
          <>
            <circle
              ref={reqPacketRef}
              cx="80"
              cy="38"
              r="5"
              fill="var(--accent-primary)"
            />
            <circle
              ref={resPacketRef}
              cx="1040"
              cy="78"
              r="4.5"
              fill="var(--accent-highlight)"
            />
          </>
        )}

        {/* Interactive layer node points */}
        {nodes.map((node, index) => {
          const cx = nodeCenters[index];
          const isActive = node.id === activeNodeId;
          const passed = index <= activeIndex;

          return (
            <g
              key={node.id}
              transform={`translate(${cx}, 38)`}
              className="cursor-pointer"
              onMouseEnter={() => onSelectNode(node.id)}
              onClick={() => onSelectNode(node.id)}
            >
              {isActive && (
                <circle
                  r="19"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                  opacity="0.45"
                />
              )}
              <circle
                r={isActive ? 14 : 11}
                fill={isActive ? "var(--accent-primary)" : "var(--bg-card)"}
                stroke={
                  isActive
                    ? "var(--accent-highlight)"
                    : passed
                      ? "var(--accent-primary)"
                      : "var(--border-subtle)"
                }
                strokeWidth="2"
              />
              <text
                y="3.5"
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fill={isActive ? "#070B14" : "var(--text-primary)"}
              >
                {node.step}
              </text>
              {/* Small vertical stem down toward its card */}
              <line
                x1="0"
                y1="14"
                x2="0"
                y2="62"
                stroke={isActive ? "var(--accent-primary)" : "var(--border-subtle)"}
                strokeWidth={isActive ? "2" : "1"}
                strokeDasharray={isActive ? undefined : "2 3"}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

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
                    transition={SPRING_CONTROLLED.micro}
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
              transition={{ duration: MOTION_DURATION.micro, ease: EASE_PREMIUM }}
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
                transition={{
                  duration: MOTION_DURATION.card,
                  delay: idx * MOTION_STAGGER.tight,
                  ease: EASE_PREMIUM,
                }}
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
                        <Tooltip key={skill.name} content={`${skill.name}: ${skill.note}`} className="w-full">
                          <Motion.button
                            type="button"
                            whileHover={{ y: -2, scale: 1.01 }}
                            whileTap={{ scale: 0.985 }}
                            transition={{ duration: MOTION_DURATION.micro, ease: EASE_PREMIUM }}
                            onMouseEnter={() => setHoveredSkill(skill)}
                            onFocus={() => setHoveredSkill(skill)}
                            onClick={() => setHoveredSkill(skill)}
                            className="group w-full text-left p-3.5 rounded-xl border transition-colors duration-200 cursor-pointer"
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
                        </Tooltip>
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

          {/* Interactive SVG Request-Response Flow (lg+) */}
          <ArchitectureSvgCanvas
            nodes={ARCHITECTURE_FLOW}
            activeNodeId={activeNode.id}
            onSelectNode={setActiveNodeId}
          />

          {/* Pipeline Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-stretch mb-6">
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
                        transition={SPRING_CONTROLLED.micro}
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
                      className="hidden sm:flex lg:hidden items-center justify-center -mr-2.5 pl-0.5 z-20 pointer-events-none"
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
                transition={{ duration: MOTION_DURATION.micro, ease: EASE_PREMIUM }}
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
