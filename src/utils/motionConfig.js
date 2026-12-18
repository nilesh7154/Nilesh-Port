// Centralized animation timing, easing, and device-capability utilities
// Aligns CSS, Framer Motion, and GSAP/ScrollTrigger around one consistent system.

export const MOTION_DURATION = {
  micro: 0.16, // 120–200ms
  button: 0.24, // 180–300ms
  modal: 0.28, // 200–350ms
  card: 0.36, // 250–450ms
  section: 0.56, // 400–700ms
  hero: 0.78, // 600–1000ms
};

export const MOTION_STAGGER = {
  tight: 0.05, // 50ms
  normal: 0.07, // 70ms
  wide: 0.095, // 95ms
};

// Custom cubic-bezier matching expo/power3 deceleration (no excessive bounce)
export const EASE_PREMIUM = [0.22, 1, 0.36, 1];

export const GSAP_EASE = {
  micro: "power2.out",
  ui: "power3.out",
  dramatic: "power4.out",
  expo: "expo.out",
};

export const SPRING_CONTROLLED = {
  micro: { type: "spring", stiffness: 360, damping: 28, mass: 0.7 },
  magnetic: { stiffness: 260, damping: 20, mass: 0.65 },
  panel: { type: "spring", stiffness: 290, damping: 28, mass: 0.85 },
};

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.18,
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function supportsFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function isCompactOrTouchDevice() {
  if (typeof window === "undefined") return true;
  return (
    window.innerWidth < 768 ||
    window.matchMedia("(hover: none), (pointer: coarse)").matches
  );
}

export function supportsViewTransitions() {
  if (typeof document === "undefined") return false;
  return typeof document.startViewTransition === "function";
}
