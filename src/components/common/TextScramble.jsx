import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789</>{}#";

export default function TextScramble({
  text,
  duration = 420,
  triggerKey,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion || !text) {
      setDisplayText(text);
      return undefined;
    }

    let frameId;
    const startTime = performance.now();
    const chars = text.split("");

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const settledCount = Math.floor(progress * chars.length);

      const scrambled = chars
        .map((ch, idx) => {
          if (ch === " " || ch === "&" || ch === "." || ch === "-") return ch;
          if (idx < settledCount) return ch;
          return GLYPHS[Math.floor((idx * 7 + elapsed * 0.06) % GLYPHS.length)];
        })
        .join("");

      setDisplayText(scrambled);

      if (progress < 1) {
        frameId = requestAnimationFrame(update);
      } else {
        setDisplayText(text);
      }
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [text, duration, triggerKey, prefersReducedMotion]);

  return <span className={className}>{displayText}</span>;
}
