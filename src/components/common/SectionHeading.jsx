import { motion as Motion, useReducedMotion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-3xl mx-auto text-center mb-14">
      {eyebrow && (
        <Motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="font-mono-code inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full mb-4"
          style={{
            color: "var(--accent-primary)",
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "var(--accent-highlight)" }}
          />
          {eyebrow}
        </Motion.span>
      )}

      {/* Text mask reveal */}
      <div className="overflow-hidden">
        <Motion.h2
          initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-fluid-section font-bold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </Motion.h2>
      </div>

      {/* Expanding gradient accent hairline */}
      <Motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
        className="h-[2px] w-20 mx-auto mt-3.5 rounded-full origin-center"
        style={{
          background:
            "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-highlight))",
        }}
      />

      {subtitle && (
        <Motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-4 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </Motion.p>
      )}
    </div>
  );
}
