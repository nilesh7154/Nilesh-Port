import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  LuCommand,
  LuDownload,
  LuMenu,
  LuMoon,
  LuSun,
  LuX,
} from "react-icons/lu";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";

const TOP_NAV_LINKS = NAV_ITEMS.filter((item) => item.id !== "credentials");

export default function Navbar({
  activeSection,
  onNavigate,
  theme,
  toggleTheme,
  onOpenPalette,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto rounded-2xl border backdrop-blur-xl px-4 sm:px-5 py-2.5 shadow-lg transition-colors"
        style={{
          backgroundColor: "var(--glass-bg)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center gap-2.5 shrink-0 group rounded-lg focus:outline-none"
          >
            <img
              src={PROFILE.avatarWebp}
              alt={PROFILE.shortName}
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl object-cover border"
              style={{ borderColor: "var(--border-subtle)" }}
            />
            <div className="leading-tight">
              <span
                className="font-heading font-bold text-sm sm:text-base block"
                style={{ color: "var(--text-primary)" }}
              >
                {PROFILE.shortName}
              </span>
              <span
                className="font-mono-code text-[11px] block"
                style={{ color: "var(--accent-primary)" }}
              >
                SWE · Java Full Stack
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {TOP_NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="relative px-3.5 py-2 rounded-xl text-xs xl:text-sm font-medium transition-colors block"
                    style={{
                      color: isActive
                        ? "var(--text-primary)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {isActive && (
                      <Motion.span
                        layoutId="navActiveIndicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl border"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          borderColor: "var(--border-subtle)",
                        }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              title="Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono-code transition hover:opacity-85 cursor-pointer"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <LuCommand className="text-xs" style={{ color: "var(--accent-primary)" }} />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to midnight dark mode"
              }
              title={theme === "dark" ? "Light mode" : "Midnight mode"}
              className="p-2 rounded-xl border transition hover:opacity-85 cursor-pointer"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {theme === "dark" ? <LuSun className="text-base" /> : <LuMoon className="text-base" />}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-950 transition hover:opacity-90"
              style={{
                background:
                  "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
              }}
            >
              <LuDownload className="text-sm" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-xl border cursor-pointer"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {mobileOpen ? <LuX className="text-lg" /> : <LuMenu className="text-lg" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <Motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t mt-3 pt-3"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <ul className="grid grid-cols-2 gap-2 pb-3">
                {TOP_NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        className="block px-3 py-2.5 rounded-xl text-sm font-medium border transition"
                        style={{
                          backgroundColor: isActive
                            ? "var(--bg-elevated)"
                            : "transparent",
                          borderColor: isActive
                            ? "var(--accent-primary)"
                            : "var(--border-subtle)",
                          color: isActive
                            ? "var(--accent-primary)"
                            : "var(--text-primary)",
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center gap-2 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-mono-code cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <LuCommand />
                  Command Palette
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-slate-950"
                  style={{
                    background:
                      "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                  }}
                >
                  <LuDownload />
                  Resume PDF
                </a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
