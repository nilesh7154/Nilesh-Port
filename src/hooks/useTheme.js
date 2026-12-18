import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import {
  prefersReducedMotion,
  supportsViewTransitions,
} from "../utils/motionConfig";

const STORAGE_KEY = "portfolio-theme";

function getSystemTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage read errors in restricted browsers
  }
  return getSystemTheme();
}

function applyThemeToDom(theme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", theme === "dark" ? "#070B14" : "#F8FAFC");
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  // Keep synced with OS color scheme until user stores a manual preference
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const media = window.matchMedia("(prefers-color-scheme: light)");

    const handleChange = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "light" || saved === "dark") return;
      } catch {
        // Proceed with system theme update
      }
      setThemeState(media.matches ? "light" : "dark");
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const persistTheme = useCallback((nextTheme) => {
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const setTheme = useCallback(
    (nextTheme) => {
      setThemeState(nextTheme);
      persistTheme(nextTheme);
    },
    [persistTheme]
  );

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = theme === "dark" ? "light" : "dark";

      // Graceful browser & reduced-motion fallback
      if (!supportsViewTransitions() || prefersReducedMotion()) {
        setTheme(nextTheme);
        return;
      }

      let x = window.innerWidth * 0.5;
      let y = 32;

      if (event?.currentTarget instanceof HTMLElement) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (typeof event?.clientX === "number" && event.clientX > 0) {
        x = event.clientX;
        y = event.clientY;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setThemeState(nextTheme);
          applyThemeToDom(nextTheme);
          persistTheme(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // Non-fatal fallback when transition is interrupted
        });
    },
    [theme, setTheme, persistTheme]
  );

  return { theme, setTheme, toggleTheme };
}
