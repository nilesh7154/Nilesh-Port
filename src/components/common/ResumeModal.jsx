import { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { LuDownload, LuExternalLink, LuFileText, LuX } from "react-icons/lu";
import { PROFILE } from "../../data/portfolioData";

import { EASE_PREMIUM, MOTION_DURATION } from "../../utils/motionConfig";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: MOTION_DURATION.modal, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-4xl h-[85vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center gap-2.5">
                <LuFileText
                  className="text-xl"
                  style={{ color: "var(--accent-primary)" }}
                />
                <div>
                  <h3 id="resume-modal-title" className="font-heading font-bold text-base sm:text-lg">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    {PROFILE.roleTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-950 transition hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                  }}
                >
                  <LuDownload />
                  Download PDF
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <LuExternalLink />
                  Open Tab
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg border hover:opacity-80 cursor-pointer"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <LuX />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-950/60 p-2 sm:p-3">
              <iframe
                src={PROFILE.resumeUrl}
                title="Nilesh Vasant Rathod Resume PDF"
                className="w-full h-full rounded-lg bg-white"
              />
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
