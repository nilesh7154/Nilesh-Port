import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { LuArrowUp } from "react-icons/lu";

export default function ScrollToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false);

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
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={onScrollTop}
          aria-label="Scroll back to top"
          title="Back to top"
          className="fixed bottom-5 left-5 z-[60] p-3 rounded-xl border shadow-lg backdrop-blur-md cursor-pointer transition hover:-translate-y-0.5"
          style={{
            backgroundColor: "var(--card-glass)",
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          <LuArrowUp className="text-lg" />
        </Motion.button>
      )}
    </AnimatePresence>
  );
}
