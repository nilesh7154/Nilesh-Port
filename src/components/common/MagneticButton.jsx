import { useRef } from "react";
import {
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  SPRING_CONTROLLED,
  isCompactOrTouchDevice,
  supportsFinePointer,
} from "../../utils/motionConfig";

export default function MagneticButton({
  children,
  className = "",
  strength = 0.24,
  disabled = false,
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_CONTROLLED.magnetic);
  const springY = useSpring(y, SPRING_CONTROLLED.magnetic);

  const magneticEnabled =
    !disabled &&
    !prefersReducedMotion &&
    supportsFinePointer() &&
    !isCompactOrTouchDevice();

  const handleMouseMove = (e) => {
    if (!magneticEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.97 }}
      transition={SPRING_CONTROLLED.micro}
      style={magneticEnabled ? { x: springX, y: springY } : undefined}
      className={`inline-flex ${className}`}
      {...props}
    >
      {children}
    </Motion.div>
  );
}
