import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  LuCompass,
  LuCopy,
  LuDownload,
  LuExternalLink,
  LuFileText,
  LuMoon,
  LuSearch,
  LuSun,
  LuX,
} from "react-icons/lu";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import { useToast } from "./ToastProvider";

export default function CommandPalette({
  open,
  onClose,
  theme,
  toggleTheme,
  onOpenResume,
  onScrollToSection,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const { notify } = useToast();

  const actions = useMemo(
    () => [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        group: "Navigate",
        label: `Go to ${item.label}`,
        hint: `#${item.id}`,
        icon: LuCompass,
        run: () => onScrollToSection(item.id),
      })),
      {
        id: "action-resume-preview",
        group: "Actions",
        label: "Preview Resume PDF",
        hint: "Modal",
        icon: LuFileText,
        run: () => onOpenResume(),
      },
      {
        id: "action-resume-download",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "203 KB",
        icon: LuDownload,
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.resumeUrl;
          link.download = PROFILE.resumeFilename;
          link.click();
          notify("Downloading resume PDF");
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: PROFILE.email,
        icon: LuCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            notify(`Copied ${PROFILE.email}`);
          } catch {
            notify("Unable to copy email automatically", "error");
          }
        },
      },
      {
        id: "action-theme",
        group: "Preferences",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Midnight Theme",
        hint: theme === "dark" ? "Light" : "Midnight",
        icon: theme === "dark" ? LuSun : LuMoon,
        run: () => {
          toggleTheme();
          notify(theme === "dark" ? "Light theme enabled" : "Midnight theme enabled", "info");
        },
      },
      {
        id: "ext-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: "@nilesh7154",
        icon: LuExternalLink,
        run: () => window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "ext-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "rathod-nilesh7154",
        icon: LuExternalLink,
        run: () => window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer"),
      },
    ],
    [theme, toggleTheme, onOpenResume, onScrollToSection, notify]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return undefined;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(focusTimer);
  }, [open]);

  const execute = (action) => {
    if (!action) return;
    onClose();
    setQuery("");
    action.run();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      execute(filtered[selectedIndex]);
    }
  };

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
          aria-label="Command Palette"
          className="fixed inset-0 z-[85] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <LuSearch
                className="text-lg shrink-0"
                style={{ color: "var(--accent-primary)" }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section, project, or action (e.g. projects, resume, email)..."
                aria-label="Search portfolio commands"
                className="w-full bg-transparent text-sm focus:outline-none"
                style={{ color: "var(--text-primary)" }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-md opacity-70 hover:opacity-100 cursor-pointer"
              >
                <LuX />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[55vh] overflow-y-auto p-2 space-y-1"
            >
              {filtered.length === 0 ? (
                <p
                  className="text-center py-8 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => execute(item)}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? "var(--bg-elevated)" : "transparent",
                        border: active
                          ? "1px solid var(--border-subtle)"
                          : "1px solid transparent",
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className="text-base shrink-0"
                          style={{
                            color: active
                              ? "var(--accent-primary)"
                              : "var(--text-secondary)",
                          }}
                        />
                        <div className="min-w-0">
                          <span className="text-sm font-medium block truncate">
                            {item.label}
                          </span>
                          <span
                            className="text-[11px] uppercase tracking-wider"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {item.group}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-mono-code text-xs shrink-0 px-2 py-0.5 rounded"
                        style={{
                          color: "var(--text-secondary)",
                          backgroundColor: "var(--bg-secondary)",
                        }}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div
              className="flex items-center justify-between px-4 py-2.5 border-t text-[11px] font-mono-code"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-muted)",
              }}
            >
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
