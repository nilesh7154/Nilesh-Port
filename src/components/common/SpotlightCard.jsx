import { useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function SpotlightCard({
  children,
  className = "",
  tilt = false,
  as: Component = "div",
  ...props
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const [tiltState, setTiltState] = useState({ rotateX: 0, rotateY: 0 });

  const supportsFinePointer =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !supportsFinePointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y, active: true });

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      setTiltState({
        rotateX: -py * 3.5,
        rotateY: px * 3.5,
      });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (tilt) {
      setTiltState({ rotateX: 0, rotateY: 0 });
    }
  };

  const MotionTag = Motion[Component] || Motion.div;

  return (
    <MotionTag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        tilt && !prefersReducedMotion
          ? {
              rotateX: tiltState.rotateX,
              rotateY: tiltState.rotateY,
            }
          : undefined
      }
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{
        transformStyle: tilt ? "preserve-3d" : undefined,
        backgroundColor: "var(--card-glass)",
        borderColor: "var(--border-subtle)",
      }}
      className={`relative overflow-hidden rounded-2xl border backdrop-blur-md transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, var(--spotlight-color), transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
