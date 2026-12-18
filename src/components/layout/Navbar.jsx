import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  LuAward,
  LuBriefcase,
  LuCommand,
  LuCpu,
  LuDownload,
  LuFolderGit2,
  LuGraduationCap,
  LuHouse,
  LuMail,
  LuMoon,
  LuSun,
  LuUser,
} from "react-icons/lu";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import {
  EASE_PREMIUM,
  MOTION_DURATION,
  MOTION_STAGGER,
  SPRING_CONTROLLED,
} from "../../utils/motionConfig";
import Tooltip from "../common/Tooltip";

const TOP_NAV_LINKS = NAV_ITEMS.filter((item) => item.id !== "credentials");

const SECTION_ICONS = {
  home: LuHouse,
  about: LuUser,
  skills: LuCpu,
  projects: LuFolderGit2,
  experience: LuBriefcase,
  education: LuGraduationCap,
  credentials: LuAward,
  contact: LuMail,
};

function MenuMorphIcon({ open, reducedMotion }) {
  const transition = reducedMotion
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 360, damping: 26 };

  return (
    <span className="relative w-4 h-[14px] block" aria-hidden="true">
      <Motion.span
        initial={false}
        animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={transition}
        className="absolute left-0 top-0 w-4 h-[2px] rounded-full origin-center"
        style={{
          backgroundColor: open ? "var(--accent-primary)" : "currentColor",
        }}
      />
      <Motion.span
        initial={false}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.16 }}
        className="absolute right-0 top-[6px] w-3 h-[2px] rounded-full origin-right"
        style={{ backgroundColor: "currentColor" }}
      />
      <Motion.span
        initial={false}
        animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={transition}
        className="absolute left-0 top-[12px] w-4 h-[2px] rounded-full origin-center"
        style={{
          backgroundColor: open ? "var(--accent-primary)" : "currentColor",
        }}
      />
    </span>
  );
}

export default function Navbar({
  activeSection,
  onNavigate,
  theme,
  toggleTheme,
  onOpenPalette,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <>
      {/* Backdrop overlay when mobile menu is open */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>

      <Motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION_DURATION.section, ease: EASE_PREMIUM }}
        className="sticky top-0 z-50 px-3 sm:px-6 pt-3 transition-all duration-300"
      >
        <nav
          aria-label="Primary Navigation"
          className={`max-w-7xl mx-auto rounded-2xl border backdrop-blur-xl px-3.5 sm:px-5 transition-all duration-300 ${
            scrolled ? "py-2 shadow-xl" : "py-2.5 shadow-lg"
          }`}
          style={{
            backgroundColor: "var(--glass-bg)",
            borderColor: mobileOpen || scrolled
              ? mobileOpen
                ? "var(--accent-primary)"
                : "color-mix(in srgb, var(--accent-primary) 26%, var(--border-subtle))"
              : "var(--border-subtle)",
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
                      className="group relative px-3.5 py-2 rounded-xl text-xs xl:text-sm font-medium transition-colors block"
                      style={{
                        color: isActive
                          ? "var(--text-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      {isActive && (
                        <Motion.span
                          layoutId="navActiveIndicator"
                          transition={SPRING_CONTROLLED.micro}
                          className="absolute inset-0 rounded-xl border"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--border-subtle)",
                          }}
                        />
                      )}
                      {isActive && (
                        <Motion.span
                          layoutId="navActiveUnderline"
                          transition={SPRING_CONTROLLED.micro}
                          className="absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full z-10"
                          style={{
                            background:
                              "linear-gradient(90deg, var(--accent-primary), var(--accent-highlight))",
                          }}
                        />
                      )}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-3.5 right-3.5 bottom-1 h-[1.5px] rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                          style={{ backgroundColor: "var(--accent-primary)" }}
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
              <Tooltip content="Quick search & actions (Ctrl+K)" position="bottom">
                <button
                  type="button"
                  onClick={onOpenPalette}
                  aria-label="Open command palette"
                  className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border text-xs font-mono-code transition hover:opacity-85 active:scale-[0.97] cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <LuCommand className="text-xs" style={{ color: "var(--accent-primary)" }} />
                  <span>Ctrl K</span>
                </button>
              </Tooltip>

              <Tooltip
                content={theme === "dark" ? "Switch to light mode" : "Switch to midnight dark"}
                position="bottom"
              >
                <button
                  type="button"
                  onClick={(e) => toggleTheme(e)}
                  aria-label={
                    theme === "dark" ? "Switch to light mode" : "Switch to midnight dark mode"
                  }
                  className="h-9 w-9 inline-flex items-center justify-center rounded-xl border transition hover:opacity-85 active:scale-[0.95] cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <Motion.span
                      key={theme}
                      initial={prefersReducedMotion ? false : { rotate: -35, scale: 0.75, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { rotate: 35, scale: 0.75, opacity: 0 }}
                      transition={{ duration: MOTION_DURATION.micro, ease: EASE_PREMIUM }}
                      className="inline-flex"
                    >
                      {theme === "dark" ? (
                        <LuSun className="text-base" />
                      ) : (
                        <LuMoon className="text-base" />
                      )}
                    </Motion.span>
                  </AnimatePresence>
                </button>
              </Tooltip>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold text-slate-950 transition hover:opacity-90"
                style={{
                  background:
                    "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                }}
              >
                <LuDownload className="text-sm" />
                <span>Resume</span>
              </a>

              <Motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-menu"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="lg:hidden h-9 px-2.5 sm:px-3 inline-flex items-center justify-center gap-2 rounded-xl border cursor-pointer transition-colors"
                style={{
                  backgroundColor: mobileOpen
                    ? "var(--bg-secondary)"
                    : "var(--bg-elevated)",
                  borderColor: mobileOpen
                    ? "var(--accent-primary)"
                    : "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <MenuMorphIcon
                  open={mobileOpen}
                  reducedMotion={Boolean(prefersReducedMotion)}
                />
                <span className="hidden min-[400px]:inline text-xs font-medium">
                  {mobileOpen ? "Close" : "Menu"}
                </span>
              </Motion.button>
            </div>
          </div>

          {/* Mobile / Tablet Navigation Panel */}
          <AnimatePresence>
            {mobileOpen && (
              <Motion.div
                id="mobile-nav-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden overflow-hidden border-t mt-3 pt-3.5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <ul className="grid grid-cols-2 gap-2 pb-3.5">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    const Icon = SECTION_ICONS[item.id] || LuHouse;
                    return (
                        <Motion.li
                        key={item.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: MOTION_DURATION.micro,
                          delay: idx * MOTION_STAGGER.tight,
                          ease: EASE_PREMIUM,
                        }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleLinkClick(e, item.id)}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? "var(--bg-elevated)"
                              : "var(--bg-secondary)",
                            borderColor: isActive
                              ? "var(--accent-primary)"
                              : "var(--border-subtle)",
                            color: isActive
                              ? "var(--accent-primary)"
                              : "var(--text-primary)",
                          }}
                        >
                          <Icon
                            className="text-sm shrink-0"
                            style={{
                              color: isActive
                                ? "var(--accent-primary)"
                                : "var(--text-secondary)",
                            }}
                          />
                          <span className="truncate">{item.label}</span>
                        </a>
                      </Motion.li>
                    );
                  })}
                </ul>

                <div
                  className="flex flex-wrap items-center gap-2 pt-3 border-t"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenPalette();
                    }}
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border text-xs font-mono-code cursor-pointer transition hover:opacity-85"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <LuCommand style={{ color: "var(--accent-primary)" }} />
                    <span>Command Palette</span>
                  </button>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFilename}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl text-xs font-semibold text-slate-950 transition hover:opacity-90"
                    style={{
                      background:
                        "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                    }}
                  >
                    <LuDownload />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </nav>
      </Motion.header>
    </>
  );
}
