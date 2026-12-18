import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import ReactGA from "react-ga4";
import { NAV_ITEMS } from "./data/portfolioData";
import { useTheme } from "./hooks/useTheme";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { ToastProvider } from "./components/common/ToastProvider";
import NotFound from "./components/common/NotFound";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import ScrollToTop from "./components/layout/ScrollToTop";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Credentials from "./components/sections/Credentials";
import Contact from "./components/sections/Contact";

const CommandPalette = lazy(() => import("./components/common/CommandPalette"));
const ResumeModal = lazy(() => import("./components/common/ResumeModal"));

function PortfolioApp() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const { scrollToTarget } = useLenisGsap({
    locked: paletteOpen || resumeOpen,
  });

  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_ID?.trim();
    if (trackingId) {
      ReactGA.initialize(trackingId);
      ReactGA.send("pageview");
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return undefined;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const scrollToSection = useCallback(
    (id) => {
      scrollToTarget(id, -14);
      setActiveSection(id);
    },
    [scrollToTarget]
  );

  const handleScrollTop = useCallback(() => {
    scrollToTarget("top");
    setActiveSection("home");
  }, [scrollToTarget]);

  const handleGoHome = useCallback(() => {
    window.history.pushState({}, "", "/");
    setPathname("/");
  }, []);

  if (pathname !== "/" && pathname !== "/index.html") {
    return <NotFound onGoHome={handleGoHome} />;
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-sky-400 focus:text-slate-950 focus:font-semibold"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          onNavigate={scrollToSection}
          onOpenResume={() => setResumeOpen(true)}
        />
        <About onOpenResume={() => setResumeOpen(true)} />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Credentials />
        <Contact />
      </main>

      <Footer onScrollTop={handleScrollTop} />
      <ScrollToTop onScrollTop={handleScrollTop} />

      <Suspense fallback={null}>
        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            theme={theme}
            toggleTheme={toggleTheme}
            onOpenResume={() => setResumeOpen(true)}
            onScrollToSection={scrollToSection}
          />
        )}
        {resumeOpen && (
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <PortfolioApp />
      </ToastProvider>
    </MotionConfig>
  );
}
