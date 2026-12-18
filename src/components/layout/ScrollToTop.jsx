import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { LuArrowUp } from "react-icons/lu";
import { EASE_PREMIUM, MOTION_DURATION } from "../../utils/motionConfig";

export default function ScrollToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <Motion.button
          type="button"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          transition={{ duration: MOTION_DURATION.button, ease: EASE_PREMIUM }}
          onClick={onScrollTop}
          aria-label="Scroll back to top"
          title="Back to top"
          className="group fixed bottom-5 left-5 z-[60] p-3 rounded-xl border shadow-lg backdrop-blur-md cursor-pointer transition-colors"
          style={{
            backgroundColor: "var(--card-glass)",
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          <LuArrowUp className="text-lg transition-transform duration-200 group-hover:-translate-y-0.5" />
        </Motion.button>
      )}
    </AnimatePresence>
  );
}
