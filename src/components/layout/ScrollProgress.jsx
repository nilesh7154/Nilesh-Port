import { motion as Motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <Motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-highlight))",
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] pointer-events-none"
    />
  );
}
