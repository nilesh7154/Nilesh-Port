import { useEffect, useRef, useState } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";
import {
  LuCompass,
  LuCopy,
  LuFileText,
  LuGraduationCap,
  LuLayers,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";
import { ABOUT_DATA, PROFILE } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";
import { useToast } from "../common/ToastProvider";

const INTEREST_ICONS = [LuLayers, LuCompass, LuShieldCheck, LuUsers];

function AnimatedCgpa({ target = 8.01 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return undefined;
    let rafId;
    const duration = 850;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className="font-mono-code font-semibold" style={{ color: "var(--accent-highlight)" }}>
      {val.toFixed(2)} CGPA
    </span>
  );
}

export default function About({ onOpenResume }) {
  const { notify } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      notify(`Copied ${PROFILE.email}`);
    } catch {
      notify("Unable to copy email automatically", "error");
    }
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.title}
          subtitle={ABOUT_DATA.subtitle}
        />

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Primary Profile Narrative */}
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7"
          >
            <SpotlightCard
              as="article"
              className="p-6 sm:p-8 flex flex-col justify-between h-full"
            >
            <div className="space-y-4">
              <span
                className="font-mono-code text-xs uppercase tracking-wider inline-block"
                style={{ color: "var(--accent-highlight)" }}
              >
                Professional Summary
              </span>
              <p
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "var(--text-primary)" }}
              >
                {ABOUT_DATA.summary}
              </p>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {ABOUT_DATA.objective}
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <LuCopy style={{ color: "var(--accent-primary)" }} />
                <span>Copy {PROFILE.email}</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition hover:opacity-85"
                style={{
                  backgroundColor: "transparent",
                  borderColor: "var(--border-subtle)",
                  color: "var(--accent-primary)",
                }}
              >
                <LuFileText />
                <span>Preview Resume</span>
              </button>
            </div>
            </SpotlightCard>
          </Motion.div>

          {/* Right Column: Snapshot + Leadership */}
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="md:col-span-5 grid gap-6"
          >
            <SpotlightCard hoverLift className="p-6">
              <div className="flex items-start gap-3.5">
                <span
                  className="p-3 rounded-xl border shrink-0"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <LuGraduationCap className="text-xl" />
                </span>
                <div>
                  <span
                    className="font-mono-code text-xs uppercase tracking-wider"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    Academic Standing
                  </span>
                  <h3
                    className="font-heading font-bold text-lg mt-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    B.E. Computer Science &amp; Engineering (2022 – 2026)
                  </h3>
                  <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                    <AnimatedCgpa target={8.01} /> (74.70%) · KBCNMU, Jalgaon
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                    Shri Jaykumar Rawal Institute of Technology, Dondaicha
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard hoverLift className="p-6">
              <div className="flex items-start gap-3.5">
                <span
                  className="p-3 rounded-xl border shrink-0"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-highlight)",
                  }}
                >
                  <LuUsers className="text-xl" />
                </span>
                <div>
                  <span
                    className="font-mono-code text-xs uppercase tracking-wider"
                    style={{ color: "var(--accent-highlight)" }}
                  >
                    Community &amp; Leadership
                  </span>
                  <h3
                    className="font-heading font-bold text-lg mt-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {ABOUT_DATA.leadership.title}
                  </h3>
                  <p
                    className="text-sm mt-1.5 leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {ABOUT_DATA.leadership.detail}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Motion.div>

          {/* Bottom 4 Engineering Interest Bento Tiles */}
          <div className="md:col-span-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_DATA.interests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              return (
                <Motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <SpotlightCard hoverLift className="p-5 h-full">
                    <Icon
                      className="text-xl mb-3"
                      style={{ color: idx % 2 === 0 ? "var(--accent-primary)" : "var(--accent-secondary)" }}
                    />
                    <h3
                      className="font-heading font-bold text-base mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {interest.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {interest.detail}
                    </p>
                  </SpotlightCard>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
