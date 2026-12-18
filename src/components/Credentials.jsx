import { useEffect, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaStar,
  FaExternalLinkAlt,
  FaAward,
  FaExpandAlt,
  FaTimes,
  FaCodeBranch,
  FaCheckCircle,
} from "react-icons/fa";
import {
  CERTIFICATIONS,
  GITHUB_HIGHLIGHTS,
  HACKERRANK_PROFILE,
  PROFILE,
} from "../data/portfolioData";
import { AmbientBackdrop, SectionHeading } from "./MotionPrimitives";

export default function Credentials() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="credentials"
      className="relative py-24 px-6 bg-gradient-to-b from-black via-gray-900 to-gray-950 text-gray-200 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Profiles & Credentials"
          title="GitHub, HackerRank, LinkedIn & Certificates"
          subtitle="Verified coding milestones, open-source repositories, professional profile highlights, and technical certifications."
        />

        {/* Top 3 Developer Profile Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-16">
          {/* HackerRank Card */}
          <Motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl p-6 bg-gray-900/75 border border-emerald-500/45 shadow-[0_0_28px_rgba(16,185,129,0.16)] hover:shadow-[0_0_40px_rgba(16,185,129,0.35)] transition-all backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 text-2xl">
                    <FaHackerrank />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">HackerRank</h3>
                    <p className="text-xs text-emerald-300">
                      @{HACKERRANK_PROFILE.username}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                  5★ Java Gold
                </span>
              </div>

              <div className="space-y-3 mt-4">
                {HACKERRANK_PROFILE.badges.map((badge) => (
                  <div
                    key={badge.name}
                    className="p-3 rounded-xl bg-gray-800/70 border border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-white">
                        {badge.name}
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <FaStar
                            key={starIdx}
                            className={
                              starIdx < badge.stars
                                ? "text-amber-400"
                                : "text-gray-700"
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mt-1.5">
                      <span>{badge.level}</span>
                      <span className="text-emerald-300 font-medium">
                        {badge.points} · {badge.solved}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={HACKERRANK_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-400/40 text-emerald-200 text-xs font-semibold uppercase tracking-wider transition"
            >
              View HackerRank Profile <FaExternalLinkAlt className="text-[11px]" />
            </a>
          </Motion.div>

          {/* GitHub Card */}
          <Motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl p-6 bg-gray-900/75 border border-cyan-500/45 shadow-[0_0_28px_rgba(6,182,212,0.16)] hover:shadow-[0_0_40px_rgba(6,182,212,0.35)] transition-all backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-2xl">
                    <FaGithub />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">GitHub</h3>
                    <p className="text-xs text-cyan-300">
                      @{GITHUB_HIGHLIGHTS.username}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                  {GITHUB_HIGHLIGHTS.publicRepos} Repos
                </span>
              </div>

              <div className="space-y-2.5 mt-4">
                {GITHUB_HIGHLIGHTS.topRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-800/70 border border-white/10 hover:border-cyan-400/60 transition group"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 truncate flex items-center gap-1.5">
                        <FaCodeBranch className="text-cyan-400 shrink-0 text-xs" />
                        <span className="truncate">{repo.name}</span>
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {repo.stack}
                      </p>
                    </div>
                    <FaExternalLinkAlt className="text-gray-500 group-hover:text-cyan-300 text-xs shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href={GITHUB_HIGHLIGHTS.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/35 border border-cyan-400/40 text-cyan-200 text-xs font-semibold uppercase tracking-wider transition"
            >
              Explore All {GITHUB_HIGHLIGHTS.publicRepos} Repositories{" "}
              <FaExternalLinkAlt className="text-[11px]" />
            </a>
          </Motion.div>

          {/* LinkedIn Card */}
          <Motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl p-6 bg-gray-900/75 border border-sky-500/45 shadow-[0_0_28px_rgba(14,165,233,0.16)] hover:shadow-[0_0_40px_rgba(14,165,233,0.35)] transition-all backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="p-3 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400 text-2xl">
                    <FaLinkedin />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">LinkedIn</h3>
                    <p className="text-xs text-sky-300">rathod-nilesh7154</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                  Open to Work
                </span>
              </div>

              <div className="p-4 rounded-xl bg-gray-800/70 border border-white/10 space-y-3 mt-4">
                <p className="text-sm font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-sky-300 leading-relaxed">
                  {PROFILE.headline}
                </p>
                <ul className="space-y-2 text-xs text-gray-300 pt-1">
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-sky-400 shrink-0 mt-0.5" />
                    <span>B.E. Computer Science Engineering (2026) · 8.01 CGPA</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-sky-400 shrink-0 mt-0.5" />
                    <span>Full Stack Java Trainee · Net-Tech India, Thane</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-sky-400 shrink-0 mt-0.5" />
                    <span>Java Programming Intern · Sumerix Global</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-sky-400 shrink-0 mt-0.5" />
                    <span>{PROFILE.location}</span>
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/rathod-nilesh7154/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/35 border border-sky-400/40 text-sky-200 text-xs font-semibold uppercase tracking-wider transition"
            >
              Connect on LinkedIn <FaExternalLinkAlt className="text-[11px]" />
            </a>
          </Motion.div>
        </div>

        {/* Certificates & Training Subsection */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-center gap-2.5 text-center"
        >
          <FaAward className="text-cyan-400 text-2xl" />
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Certificates &amp; Technical Training
          </h3>
        </Motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CERTIFICATIONS.map((cert, idx) => (
            <Motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl p-6 bg-gray-800/55 border border-cyan-500/40 hover:border-cyan-400/80 shadow-[0_4px_25px_rgba(6,182,212,0.14)] hover:shadow-[0_0_35px_rgba(6,182,212,0.38)] transition-all backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-500/40">
                    {cert.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {cert.date}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-sm font-semibold text-sky-400 mt-1">
                  {cert.issuer}
                </p>
                <p className="text-sm text-gray-300 mt-2.5 leading-relaxed">
                  {cert.description}
                </p>

                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="mt-4 relative w-full h-44 rounded-xl overflow-hidden border border-white/15 group/img cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-sm font-semibold text-white">
                      <FaExpandAlt />
                      Preview Certificate
                    </div>
                  </button>
                )}
              </div>

              {(cert.verifyUrl || cert.image) && (
                <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-3">
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                    >
                      <FaExpandAlt />
                      Preview Image
                    </button>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                    >
                      Verify Credential <FaExternalLinkAlt className="text-[11px]" />
                    </a>
                  )}
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <Motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-gray-900 border border-cyan-500/50 rounded-2xl p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-cyan-300">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 cursor-pointer"
                >
                  <FaTimes />
                </button>
              </div>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full max-h-[75vh] object-contain rounded-xl bg-white"
              />
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
