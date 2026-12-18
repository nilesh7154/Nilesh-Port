import { useEffect, useRef, useState } from "react";
import { ReactTyped } from "react-typed";
import { motion as Motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaFilePdf,
  FaArrowDown,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

const images = [
  "/Image/ai.jpg",
  "/Image/bg1.jpg",
  "/Image/bg2.jpg",
  "/Image/bg3.jpg",
  "/Image/bg4.jpg",
  "/Image/bg5.jpg",
];

const quickLinks = [
  {
    label: "GitHub",
    href: "https://github.com/nilesh7154",
    icon: FaGithub,
    badgeClass: "hover:border-cyan-400 hover:text-cyan-300",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rathod-nilesh7154/",
    icon: FaLinkedin,
    badgeClass: "hover:border-sky-400 hover:text-sky-300",
  },
  {
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/rathodnilesh7154",
    icon: FaHackerrank,
    badgeClass: "hover:border-emerald-400 hover:text-emerald-300",
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageIndex((prev) => (prev + 1) % images.length);
        }
      },
      { threshold: 0.6 }
    );

    if (node) observer.observe(node);

    const timer = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 6500);

    return () => {
      clearInterval(timer);
      if (node) observer.unobserve(node);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-20 sm:pb-24 pt-24 px-6 sm:px-12 text-white overflow-hidden bg-gray-950"
    >
      {/* Animated Background Slideshow */}
      {images.map((src, idx) => (
        <Motion.div
          key={src}
          initial={false}
          animate={{
            opacity: idx === imageIndex ? 1 : 0,
            scale: idx === imageIndex ? 1.04 : 1.1,
          }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}

      {/* Readability & Mood Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/65 to-gray-950/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-950/40 to-transparent pointer-events-none" />

      {/* Subtle Floating Gradient Orbs */}
      <Motion.div
        animate={{ y: [0, -18, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-16 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-3xl space-y-5">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Open to Java Full Stack Roles · 2026 CSE Graduate
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-gray-900/70 text-gray-200 border border-white/15 backdrop-blur-md">
            <FaMapMarkerAlt className="text-cyan-400" />
            {PROFILE.location}
          </span>
        </Motion.div>

        <Motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-[2px_4px_12px_rgba(0,0,0,0.85)]"
        >
          {PROFILE.name}
        </Motion.h1>

        <Motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium drop-shadow-[1px_1px_5px_rgba(0,0,0,0.7)]"
        >
          I&apos;m a{" "}
          <span className="inline-block relative min-w-[270px] sm:min-w-[330px]">
            <span className="border-b-4 border-cyan-400 inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 font-bold">
              <ReactTyped
                strings={PROFILE.typedRoles}
                typeSpeed={55}
                backSpeed={35}
                loop
              />
            </span>
          </span>
        </Motion.h2>

        <Motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-sm sm:text-base text-gray-200/90 max-w-2xl leading-relaxed"
        >
          Building scalable backend REST APIs with{" "}
          <span className="text-cyan-300 font-semibold">
            Java, Spring Boot, Spring Security &amp; Hibernate
          </span>{" "}
          paired with responsive, interactive frontends in{" "}
          <span className="text-cyan-300 font-semibold">
            React.js &amp; Tailwind CSS
          </span>
          .
        </Motion.p>

        {/* Action CTAs */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.45)] transition transform hover:-translate-y-0.5 active:scale-95"
          >
            <FaFilePdf />
            View Resume
          </a>

          <Link
            to="project"
            smooth
            duration={500}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-900/80 hover:bg-gray-800 border border-cyan-500/50 text-cyan-200 font-semibold text-sm backdrop-blur-md cursor-pointer transition transform hover:-translate-y-0.5 active:scale-95"
          >
            Explore Projects
          </Link>

          <div className="flex items-center gap-2">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-gray-900/75 border border-white/15 text-xs font-medium text-gray-200 backdrop-blur-md transition ${item.badgeClass}`}
                >
                  <Icon className="text-sm" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Motion.a>
              );
            })}
          </div>
        </Motion.div>
      </div>

      {/* Scroll Down Cue */}
      <Motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute bottom-6 right-8 z-10"
      >
        <Link
          to="about"
          smooth
          duration={500}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-300/80 hover:text-cyan-200 cursor-pointer"
        >
          <span>Scroll</span>
          <FaArrowDown />
        </Link>
      </Motion.div>
    </section>
  );
}
