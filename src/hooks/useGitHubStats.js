import { useEffect, useState } from "react";
import { GITHUB_FALLBACK } from "../data/portfolioData";

const CACHE_KEY = "nilesh_gh_activity_v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

const SHOWCASE_REPO_NAMES = new Set([
  "medi_connect_backend",
  "medi_connect_frontend",
  "ems",
  "event_ticket_booking_system",
  "e-commerce-footwear",
  "ttms",
  "nilesh-port",
  "js-game",
]);

function computeLanguageDistribution(repos) {
  const counts = {};
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts[repo.language] = (counts[repo.language] || 0) + 1;
  }
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

export function useGitHubStats(username = GITHUB_FALLBACK.username) {
  const [state, setState] = useState({
    loading: true,
    isLive: false,
    rateLimited: false,
    publicRepos: GITHUB_FALLBACK.publicRepos,
    followers: null,
    repos: GITHUB_FALLBACK.topRepos,
    languages: [],
    profileUrl: GITHUB_FALLBACK.url,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setState({ ...cached.data, loading: false });
            }
            return;
          }
        }
      } catch {
        // Ignore corrupt cache
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              username
            )}/repos?sort=updated&per_page=30`,
            {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" },
            }
          ),
        ]);

        if (userRes.status === 403 || reposRes.status === 403) {
          if (!cancelled) {
            setState((prev) => ({ ...prev, loading: false, rateLimited: true }));
          }
          return;
        }

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API unavailable");
        }

        const user = await userRes.json();
        const rawRepos = await reposRes.json();
        const ownRepos = Array.isArray(rawRepos)
          ? rawRepos.filter((r) => !r.fork)
          : [];

        // Keep repository list focused on repositories not already featured in Projects
        const supplementaryRepos = ownRepos
          .filter((r) => !SHOWCASE_REPO_NAMES.has(r.name.toLowerCase()))
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, 4)
          .map((r) => ({
            name: r.name,
            language: r.language || "Code",
            description: r.description || "Public repository on GitHub.",
            html_url: r.html_url,
            stars: r.stargazers_count || 0,
            updatedAt: r.pushed_at,
          }));

        const data = {
          isLive: true,
          rateLimited: false,
          publicRepos:
            typeof user.public_repos === "number"
              ? user.public_repos
              : GITHUB_FALLBACK.publicRepos,
          followers: typeof user.followers === "number" ? user.followers : null,
          repos:
            supplementaryRepos.length > 0
              ? supplementaryRepos
              : GITHUB_FALLBACK.topRepos,
          languages: computeLanguageDistribution(ownRepos),
          profileUrl: user.html_url || GITHUB_FALLBACK.url,
        };

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data })
          );
        } catch {
          // Ignore storage quota errors
        }

        if (!cancelled) {
          setState({ ...data, loading: false });
        }
      } catch {
        if (!cancelled) {
          setState((prev) => ({ ...prev, loading: false }));
        }
      } finally {
        clearTimeout(timeout);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
