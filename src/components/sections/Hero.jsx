import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { FaGithub, FaJava, FaLinkedin, FaReact } from "react-icons/fa";
import { SiPostgresql, SiSpringboot } from "react-icons/si";
import {
  LuArrowDown,
  LuArrowRight,
  LuDownload,
  LuEye,
  LuMapPin,
} from "react-icons/lu";
import { PROFILE } from "../../data/portfolioData";
import MagneticButton from "../common/MagneticButton";
import TextScramble from "../common/TextScramble";
import Tooltip from "../common/Tooltip";
import {
  EASE_PREMIUM,
  GSAP_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  isCompactOrTouchDevice,
  supportsFinePointer,
} from "../../utils/motionConfig";
import gsap from "gsap";

function ConstellationCanvas() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let animId;
    let isVisible = true;
    const isSmallScreen = window.innerWidth < 768;
    const count = isSmallScreen ? 22 : 42;
    const maxDist = isSmallScreen ? 105 : 135;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const parent = canvas.parentElement;
    const width = () => parent?.clientWidth || 1000;
    const height = () => parent?.clientHeight || 700;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width(),
      y: Math.random() * height(),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 1,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const draw = () => {
      animId = requestAnimationFrame(draw);
      if (!isVisible) return;

      const w = width();
      const h = height();
      ctx.clearRect(0, 0, w, h);

      const isLight = document.documentElement.classList.contains("light");
      const dotColor = isLight ? "rgba(2, 132, 199, 0.38)" : "rgba(56, 189, 248, 0.45)";
      const lineBase = isLight ? "2, 132, 199" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    animId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

const FLOATING_TECH = [
  {
    label: "Java 21",
    tip: "Core Java · OOP · Collections · Concurrency",
    icon: FaJava,
    color: "#F59E0B",
    pos: "top-6 -left-4 sm:-left-8",
    delay: 0,
  },
  {
    label: "Spring Boot",
    tip: "REST APIs · Spring Security · JPA / Hibernate",
    icon: SiSpringboot,
    color: "#2DD4BF",
    pos: "top-16 -right-3 sm:-right-7",
    delay: 0.65,
  },
  {
    label: "React.js",
    tip: "Component Architecture · Hooks · Tailwind CSS",
    icon: FaReact,
    color: "#38BDF8",
    pos: "bottom-16 -left-3 sm:-left-7",
    delay: 1.15,
  },
  {
    label: "PostgreSQL",
    tip: "Relational Schemas · SQL · Flyway Migrations",
    icon: SiPostgresql,
    color: "#8B5CF6",
    pos: "bottom-5 -right-3 sm:-right-6",
    delay: 1.65,
  },
  {
    label: "GitHub",
    tip: "Version Control · Branches · CI Collaboration",
    icon: FaGithub,
    color: "var(--text-primary)",
    pos: "top-1/2 -left-6 sm:-left-11 -translate-y-1/2",
    delay: 2.15,
  },
];

export default function Hero({ onNavigate, onOpenResume }) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const portraitFrameRef = useRef(null);
  const heroSpotRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);

  const interactiveDesktop =
    !prefersReducedMotion && supportsFinePointer() && !isCompactOrTouchDevice();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      if (portraitFrameRef.current) {
        gsap.fromTo(
          portraitFrameRef.current,
          { clipPath: "inset(8% 0% 8% 0% round 22px)", opacity: 0.25 },
          {
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            opacity: 1,
            duration: MOTION_DURATION.hero,
            ease: GSAP_EASE.dramatic,
            clearProps: "clipPath",
          }
        );
      }

      gsap.from(".hero-gsap-stagger", {
        y: 16,
        opacity: 0,
        duration: MOTION_DURATION.hero * 0.8,
        stagger: MOTION_STAGGER.normal,
        ease: GSAP_EASE.ui,
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleHeroMouseMove = (e) => {
    if (!interactiveDesktop || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (heroSpotRef.current) {
      heroSpotRef.current.style.opacity = "1";
      heroSpotRef.current.style.background = `radial-gradient(560px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.13), rgba(139, 92, 246, 0.05) 35%, transparent 65%)`;
    }
    if (portraitFrameRef.current) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      portraitFrameRef.current.style.transform = `perspective(1000px) rotateY(${(
        normX * 4
      ).toFixed(2)}deg) rotateX(${(-normY * 4).toFixed(2)}deg)`;
    }
  };

  const handleHeroMouseLeave = () => {
    if (heroSpotRef.current) {
      heroSpotRef.current.style.opacity = "0";
    }
    if (portraitFrameRef.current) {
      portraitFrameRef.current.style.transform =
        "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    }
  };

  const photos = PROFILE.portraitGallery || [
    { src: PROFILE.portraitWebp, alt: PROFILE.name, label: "Portrait", width: 760, height: 832 },
  ];
  const currentPhoto = photos[photoIndex] || photos[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const glowParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || photos.length < 2) return undefined;
    const photoTimer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 5500);
    return () => clearInterval(photoTimer);
  }, [prefersReducedMotion, photos.length]);

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative min-h-[calc(100vh-4.5rem)] flex items-center py-14 sm:py-20 px-4 sm:px-6 overflow-hidden bg-arch-grid"
    >
      <ConstellationCanvas />

      {/* Soft Aurora Gradient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[920px] max-w-[130vw] h-[380px] opacity-30 blur-[110px] animate-aurora-slow"
        style={{
          background:
            "radial-gradient(ellipse at 25% 40%, var(--accent-primary), transparent 60%), radial-gradient(ellipse at 75% 50%, var(--accent-secondary), transparent 60%)",
        }}
      />

      {/* Interactive desktop cursor spotlight (zero React re-render) */}
      <div
        ref={heroSpotRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* Ambient gradient lighting with subtle scroll parallax */}
      <Motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { background: "var(--accent-primary)" }
            : { background: "var(--accent-primary)", y: glowParallaxY }
        }
        className="pointer-events-none absolute -top-32 left-1/4 w-[460px] h-[460px] rounded-full blur-[120px] opacity-20"
      />
      <Motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { background: "var(--accent-secondary)" }
            : { background: "var(--accent-secondary)", y: portraitParallaxY }
        }
        className="pointer-events-none absolute -bottom-32 right-1/5 w-[420px] h-[420px] rounded-full blur-[120px] opacity-20"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: Engineering Introduction */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-gsap-stagger flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: "var(--card-glass)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-highlight)",
              }}
            >
              <span className="relative flex w-2 h-2">
                {!prefersReducedMotion && (
                  <span
                    className="absolute inset-0 rounded-full animate-soft-ping"
                    style={{ backgroundColor: "var(--accent-highlight)" }}
                  />
                )}
                <span
                  className="relative w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                />
              </span>
              {PROFILE.availability}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border"
              style={{
                backgroundColor: "var(--card-glass)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <LuMapPin style={{ color: "var(--accent-primary)" }} />
              {PROFILE.location}
            </span>
          </div>

          <div className="space-y-3">
            <div className="overflow-hidden">
              <h1
                className="hero-gsap-stagger font-heading text-fluid-hero font-bold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                Hi, I&apos;m{" "}
                <span className="gradient-text-brand">{PROFILE.shortName}.</span>
              </h1>
            </div>

            <div className="hero-gsap-stagger flex flex-wrap items-center gap-2.5">
              <p
                className="font-heading text-lg sm:text-2xl font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {PROFILE.roleTitle}
              </p>
              <span
                className="font-mono-code inline-flex items-center px-3 py-1 rounded-lg border text-xs overflow-hidden min-w-[200px] justify-center"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--accent-primary)",
                }}
              >
                <TextScramble
                  text={PROFILE.roles[roleIndex]}
                  triggerKey={roleIndex}
                  duration={440}
                />
              </span>
            </div>
          </div>

          <p
            className="hero-gsap-stagger text-base sm:text-lg max-w-2xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {PROFILE.heroDescription}
          </p>

          {/* Primary Actions */}
          <div className="hero-gsap-stagger flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="btn-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 shadow-lg cursor-pointer transition hover:opacity-95 active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                }}
              >
                <span>View Projects</span>
                <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition hover:opacity-90 active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--card-glass)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <LuDownload
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  style={{ color: "var(--accent-primary)" }}
                />
                <span>Download Resume</span>
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium border cursor-pointer transition hover:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor: "transparent",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <LuEye />
              <span>Preview PDF</span>
            </button>
          </div>

          {/* GitHub & LinkedIn quick links */}
          <div className="hero-gsap-stagger flex flex-wrap items-center gap-4 pt-1">
            <MagneticButton strength={0.18}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-3 py-1.5 -ml-3 rounded-lg text-sm font-medium transition hover:opacity-85"
                style={{ color: "var(--text-secondary)" }}
              >
                <FaGithub className="text-lg transition-transform duration-200 group-hover:scale-110" style={{ color: "var(--text-primary)" }} />
                <span>github.com/{PROFILE.githubUsername}</span>
              </a>
            </MagneticButton>

            <span style={{ color: "var(--border-subtle)" }}>•</span>

            <MagneticButton strength={0.18}>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-3 py-1.5 -ml-3 sm:ml-0 rounded-lg text-sm font-medium transition hover:opacity-85"
                style={{ color: "var(--text-secondary)" }}
              >
                <FaLinkedin className="text-lg transition-transform duration-200 group-hover:scale-110" style={{ color: "var(--accent-primary)" }} />
                <span>linkedin.com/in/rathod-nilesh7154</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right: Portrait + Floating Tech Badges */}
        <Motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: MOTION_DURATION.hero * 0.75, delay: 0.08, ease: EASE_PREMIUM }}
          style={prefersReducedMotion ? undefined : { y: portraitParallaxY }}
          className="lg:col-span-5 flex justify-center"
        >
          <div
            ref={portraitFrameRef}
            className="relative w-64 sm:w-72 md:w-80 transition-transform duration-200 ease-out"
          >
            {/* Soft gradient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl opacity-35 blur-2xl"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
            />

            {/* Animated rotating hairline border frame */}
            <div className="relative rounded-3xl p-[2px] overflow-hidden shadow-2xl">
              <div
                aria-hidden="true"
                className="absolute -inset-[50%] animate-orbit-spin opacity-60 pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--accent-primary), transparent 30%, var(--accent-secondary) 55%, transparent 80%, var(--accent-highlight))",
                }}
              />

              <div
                className="relative rounded-[22px] p-2 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="relative w-full h-[350px] sm:h-[400px] overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <Motion.img
                      key={currentPhoto.src}
                      src={currentPhoto.src}
                      alt={currentPhoto.alt}
                      width={currentPhoto.width}
                      height={currentPhoto.height}
                      fetchPriority="high"
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: MOTION_DURATION.section, ease: EASE_PREMIUM }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>

                  {/* Portrait switcher dots */}
                  {photos.length > 1 && (
                    <div
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-md"
                      style={{
                        backgroundColor: "var(--glass-bg)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      {photos.map((photo, idx) => {
                        const isActive = idx === photoIndex;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => setPhotoIndex(idx)}
                            aria-label={`Show ${photo.label} portrait`}
                            className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                            style={{
                              width: isActive ? "20px" : "8px",
                              backgroundColor: isActive
                                ? "var(--accent-primary)"
                                : "var(--text-muted)",
                            }}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {FLOATING_TECH.map((item) => {
              const Icon = item.icon;
              return (
                <Motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 1, scale: 1, y: [0, -6, 0] }
                  }
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08, y: -4 }}
                  transition={{
                    opacity: { duration: MOTION_DURATION.card, delay: 0.14 + item.delay * 0.12 },
                    scale: { duration: MOTION_DURATION.card, delay: 0.14 + item.delay * 0.12 },
                    y: {
                      duration: 4.5,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`hidden sm:flex absolute ${item.pos} z-20`}
                >
                  <Tooltip content={item.tip}>
                    <div
                      className="flex items-center gap-2 px-3 py-2 rounded-xl border shadow-lg backdrop-blur-md cursor-default"
                      style={{
                        backgroundColor: "var(--card-glass)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <Icon className="text-base shrink-0" style={{ color: item.color }} />
                      <span className="font-mono-code text-xs font-medium">{item.label}</span>
                    </div>
                  </Tooltip>
                </Motion.div>
              );
            })}
          </div>
        </Motion.div>
      </div>

      {/* Scroll indicator */}
      <Motion.button
        type="button"
        onClick={() => onNavigate("about")}
        aria-label="Scroll to About section"
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 font-mono-code text-xs uppercase tracking-widest cursor-pointer transition hover:opacity-80"
        style={{ color: "var(--text-secondary)" }}
      >
        <span>Scroll</span>
        <LuArrowDown style={{ color: "var(--accent-primary)" }} />
      </Motion.button>
    </section>
  );
}
