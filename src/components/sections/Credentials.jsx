import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FaGithub, FaHackerrank, FaStar } from "react-icons/fa";
import {
  LuAward,
  LuExternalLink,
  LuGitBranch,
  LuMaximize2,
  LuX,
} from "react-icons/lu";
import {
  CERTIFICATIONS,
  HACKERRANK_PROFILE,
  PROFILE,
} from "../../data/portfolioData";
import { useGitHubStats } from "../../hooks/useGitHubStats";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";

const LANG_COLORS = {
  Java: "#F59E0B",
  JavaScript: "#38BDF8",
  TypeScript: "#8B5CF6",
  HTML: "#F97316",
  CSS: "#2DD4BF",
};

export default function Credentials() {
  const [selectedCert, setSelectedCert] = useState(null);
  const github = useGitHubStats(PROFILE.githubUsername);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="credentials"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-main)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Certifications & Developer Activity"
          title="Verified Credentials, HackerRank & GitHub"
          subtitle="Independent skill certifications, problem-solving milestones, and live public repository activity from GitHub."
        />

        {/* Verified Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {CERTIFICATIONS.map((cert, idx) => (
            <Motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <SpotlightCard hoverLift as="article" className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="font-mono-code inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      <LuAward />
                      <span>{cert.category}</span>
                    </span>
                    <span
                      className="font-mono-code text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {cert.date}
                    </span>
                  </div>

                  <h3
                    className="font-heading text-xl font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    className="text-sm font-medium mt-1"
                    style={{ color: "var(--accent-highlight)" }}
                  >
                    {cert.issuer}
                  </p>
                  <p
                    className="text-sm mt-3 leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {cert.description}
                  </p>

                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="group relative w-full h-44 mt-4 rounded-xl overflow-hidden border cursor-pointer"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate preview`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-semibold text-white">
                        <LuMaximize2 />
                        Preview Certificate
                      </span>
                    </button>
                  )}
                </div>

                <div
                  className="flex flex-wrap items-center gap-4 mt-5 pt-4 border-t"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition hover:opacity-80"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      <span>Verify Credential</span>
                      <LuExternalLink />
                    </a>
                  )}
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition hover:opacity-85"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <LuMaximize2 />
                      <span>View Image</span>
                    </button>
                  )}
                </div>
              </SpotlightCard>
            </Motion.div>
          ))}
        </div>

        {/* HackerRank + Live GitHub Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* HackerRank Achievements */}
          <SpotlightCard className="lg:col-span-5 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <span
                    className="p-2.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                      color: "#2EC866",
                    }}
                  >
                    <FaHackerrank className="text-2xl" />
                  </span>
                  <div>
                    <h3
                      className="font-heading font-bold text-lg"
                      style={{ color: "var(--text-primary)" }}
                    >
                      HackerRank Achievements
                    </h3>
                    <p
                      className="font-mono-code text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      @{HACKERRANK_PROFILE.username}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {HACKERRANK_PROFILE.badges.map((badge) => (
                  <div
                    key={badge.name}
                    className="p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-semibold text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {badge.name}
                      </span>
                      <span
                        className="flex items-center gap-0.5 text-xs"
                        aria-label={`${badge.stars} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <FaStar
                            key={starIdx}
                            style={{
                              color:
                                starIdx < badge.stars
                                  ? "#FBBF24"
                                  : "var(--border-subtle)",
                            }}
                          />
                        ))}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1.5">
                      <span style={{ color: "var(--accent-highlight)" }}>
                        {badge.level}
                      </span>
                      <span
                        className="font-mono-code"
                        style={{ color: "var(--text-secondary)" }}
                      >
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
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border text-xs font-semibold uppercase tracking-wider transition hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-highlight)",
              }}
            >
              <span>View HackerRank Profile</span>
              <LuExternalLink />
            </a>
          </SpotlightCard>

          {/* Live GitHub Activity Widget */}
          <SpotlightCard className="lg:col-span-7 p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <span
                    className="p-2.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <FaGithub className="text-2xl" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className="font-heading font-bold text-lg"
                        style={{ color: "var(--text-primary)" }}
                      >
                        GitHub Activity
                      </h3>
                      <span
                        className="font-mono-code text-[11px] px-2 py-0.5 rounded-full border"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          borderColor: "var(--border-subtle)",
                          color: github.isLive
                            ? "var(--accent-highlight)"
                            : "var(--text-secondary)",
                        }}
                      >
                        {github.loading
                          ? "Syncing..."
                          : github.isLive
                            ? "Live API"
                            : github.rateLimited
                              ? "Cached Fallback (Rate Limit)"
                              : "Cached Fallback"}
                      </span>
                    </div>
                    <p
                      className="font-mono-code text-xs mt-0.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      @{PROFILE.githubUsername} · {github.publicRepos} public repositories
                      {typeof github.followers === "number"
                        ? ` · ${github.followers} followers`
                        : ""}
                    </p>
                  </div>
                </div>

                <a
                  href={github.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition hover:opacity-85"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <span>Profile</span>
                  <LuExternalLink />
                </a>
              </div>

              {/* Language Distribution Bar when live data is available */}
              {github.languages.length > 0 && (
                <div
                  className="mb-5 p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <p
                    className="font-mono-code text-[11px] uppercase tracking-wider mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Repository Language Distribution
                  </p>
                  <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-0.5 mb-2.5">
                    {github.languages.map((lang, idx) => (
                      <Motion.div
                        key={lang.name}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: idx * 0.07, ease: "easeOut" }}
                        title={`${lang.name}: ${lang.percentage}%`}
                        className="origin-left h-full"
                        style={{
                          width: `${lang.percentage}%`,
                          backgroundColor:
                            LANG_COLORS[lang.name] || "var(--accent-primary)",
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {github.languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 font-mono-code"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor:
                              LANG_COLORS[lang.name] || "var(--accent-primary)",
                          }}
                        />
                        {lang.name} ({lang.percentage}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Repositories list */}
              {github.loading ? (
                <div className="space-y-2.5">
                  {[1, 2, 3, 4].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-14 rounded-xl animate-pulse border"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-subtle)",
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {github.repos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl border transition hover:-translate-y-0.5 group"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <LuGitBranch
                            className="shrink-0"
                            style={{ color: "var(--accent-primary)" }}
                          />
                          <span
                            className="font-mono-code text-xs sm:text-sm font-semibold truncate"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {repo.name}
                          </span>
                          {repo.language && (
                            <span
                              className="font-mono-code text-[11px] px-2 py-0.5 rounded-md border shrink-0"
                              style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--accent-highlight)",
                              }}
                            >
                              {repo.language}
                            </span>
                          )}
                        </div>
                        {repo.description && (
                          <p
                            className="text-xs mt-1 truncate"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {repo.description}
                          </p>
                        )}
                      </div>
                      <LuExternalLink
                        className="shrink-0 text-sm opacity-60 group-hover:opacity-100"
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href={`${github.profileUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border text-xs font-semibold uppercase tracking-wider transition hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-primary)",
              }}
            >
              <span>Explore All {github.publicRepos} Repositories</span>
              <LuExternalLink />
            </a>
          </SpotlightCard>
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
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <Motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0, y: 6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-w-4xl w-full rounded-2xl border p-4 sm:p-6 shadow-2xl"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 id="cert-modal-title" className="font-heading text-lg font-bold">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs" style={{ color: "var(--accent-primary)" }}>
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-xl border cursor-pointer"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <LuX />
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
