import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  FaAward,
  FaCodeBranch,
  FaExternalLinkAlt,
  FaGithub,
  FaHackerrank,
  FaSearchPlus,
  FaStar,
  FaTimes,
} from "react-icons/fa";
import {
  CERTIFICATIONS,
  GITHUB_HIGHLIGHTS,
  HACKERRANK_PROFILE,
} from "../data/portfolioData";

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewCert]);

  return (
    <section
      id="certifications"
      className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 tracking-wide underline decoration-cyan-400 underline-offset-8 text-white">
          Certifications &amp; Coding Profiles
        </h2>

        <p className="italic text-gray-400 mb-12 text-center max-w-3xl mx-auto">
          Verified certifications, training credentials, HackerRank problem-solving
          badges, and featured GitHub repositories.
        </p>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-14">
          {CERTIFICATIONS.map((cert) => (
            <Motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between bg-gray-800/55 backdrop-blur-md rounded-xl p-6 border border-cyan-600/80 shadow-[0_4px_22px_rgba(0,255,255,0.18)] hover:shadow-[0_0_36px_rgba(0,255,255,0.4)] transition-all"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-300">
                    <FaAward />
                    {cert.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium text-sky-300 mb-3">
                  {cert.issuer}
                </p>

                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="group relative w-full h-44 mb-4 rounded-lg overflow-hidden border border-gray-700 bg-gray-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-sm font-semibold text-white">
                      <FaSearchPlus />
                      Preview Certificate
                    </span>
                  </button>
                )}

                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  {cert.description}
                </p>
              </div>

              {(cert.verifyUrl || cert.image) && (
                <div className="pt-3 border-t border-gray-700/70 flex flex-wrap items-center gap-4">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-100 transition-colors"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      Verify Credential
                    </a>
                  )}
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-cyan-600/20 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-600 hover:text-white transition-all cursor-pointer"
                    >
                      <FaSearchPlus />
                      View Image
                    </button>
                  )}
                </div>
              )}
            </Motion.article>
          ))}
        </div>

        {/* Coding Profiles: HackerRank & GitHub */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* HackerRank */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="bg-gray-800/55 backdrop-blur-md rounded-xl p-6 border border-emerald-500/50 shadow-[0_4px_24px_rgba(16,185,129,0.14)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <FaHackerrank className="text-3xl text-[#2EC866]" />
                <div>
                  <h3 className="text-xl font-bold text-white">HackerRank</h3>
                  <p className="text-xs text-gray-400">
                    @{HACKERRANK_PROFILE.username}
                  </p>
                </div>
              </div>
              <a
                href={HACKERRANK_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white transition-all"
              >
                View Profile
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {HACKERRANK_PROFILE.badges.map((badge) => (
                <div
                  key={badge.name}
                  className="p-3.5 rounded-lg bg-gray-900/75 border border-gray-700/80"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-white">
                      {badge.name}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-amber-400 text-xs">
                      {Array.from({ length: badge.stars }).map((_, idx) => (
                        <FaStar key={idx} />
                      ))}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-300 font-medium">
                    {badge.level}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {badge.points} · {badge.solved}
                  </p>
                </div>
              ))}
            </div>
          </Motion.div>

          {/* GitHub Highlights */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            viewport={{ once: true }}
            className="bg-gray-800/55 backdrop-blur-md rounded-xl p-6 border border-sky-500/50 shadow-[0_4px_24px_rgba(56,189,248,0.14)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <FaGithub className="text-3xl text-sky-400" />
                <div>
                  <h3 className="text-xl font-bold text-white">
                    GitHub Repositories
                  </h3>
                  <p className="text-xs text-gray-400">
                    @{GITHUB_HIGHLIGHTS.username} ·{" "}
                    {GITHUB_HIGHLIGHTS.publicRepos}+ public repositories
                  </p>
                </div>
              </div>
              <a
                href={GITHUB_HIGHLIGHTS.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-sky-600/20 border border-sky-500/40 text-sky-300 hover:bg-sky-600 hover:text-white transition-all"
              >
                All Repos
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>

            <div className="space-y-2.5">
              {GITHUB_HIGHLIGHTS.topRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-gray-900/75 border border-gray-700/80 hover:border-sky-400/70 transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FaCodeBranch className="text-sky-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-100 group-hover:text-sky-300 truncate">
                        {repo.name}
                      </p>
                      <p className="text-xs text-gray-400">{repo.stack}</p>
                    </div>
                  </div>
                  <FaExternalLinkAlt className="text-xs text-gray-500 group-hover:text-sky-300 shrink-0" />
                </a>
              ))}
            </div>
          </Motion.div>
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
        >
          <div
            className="relative max-w-4xl w-full bg-gray-900 border border-cyan-500/50 rounded-xl p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-cyan-300">
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="w-full max-h-[75vh] object-contain rounded-lg bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}
