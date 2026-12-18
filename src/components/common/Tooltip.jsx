import { useId, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { EASE_PREMIUM, MOTION_DURATION } from "../../utils/motionConfig";

export default function Tooltip({
  content,
  children,
  position = "top",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const prefersReducedMotion = useReducedMotion();

  if (!content) return children;

  const isBottom = position === "bottom";

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      aria-describedby={open ? tooltipId : undefined}
    >
      {children}
      <AnimatePresence>
        {open && (
          <Motion.span
            id={tooltipId}
            role="tooltip"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: isBottom ? -4 : 4, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: isBottom ? -4 : 4, scale: 0.96 }
            }
            transition={{
              duration: MOTION_DURATION.micro,
              ease: EASE_PREMIUM,
            }}
            className={`pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 z-50 w-max max-w-[240px] px-2.5 py-1.5 rounded-lg border text-[11px] leading-snug font-medium shadow-lg whitespace-normal text-center ${
              isBottom ? "top-full mt-2" : "bottom-full mb-2"
            }`}
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {content}
          </Motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
