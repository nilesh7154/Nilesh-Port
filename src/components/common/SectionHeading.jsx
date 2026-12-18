import { motion as Motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-3xl mx-auto text-center mb-14"
    >
      {eyebrow && (
        <span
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
        </span>
      )}
      <h2
        className="font-heading text-fluid-section font-bold tracking-tight"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </Motion.div>
  );
}
