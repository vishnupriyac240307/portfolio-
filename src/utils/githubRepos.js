import { useEffect, useState } from "react";

const GITHUB_REPOS_CACHE_KEY = "vp-github-repos-v1";
const GITHUB_API_URL =
  "https://api.github.com/users/vishnupriyac240307/repos?per_page=100&sort=updated";

function extractRepoName(githubUrl) {
  if (!githubUrl) return "";
  try {
    const cleaned = githubUrl.replace(/\/+$/, "");
    return cleaned.split("/").pop()?.toLowerCase() || "";
  } catch {
    return "";
  }
}

function readCachedRepos() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(GITHUB_REPOS_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Fetches public repository metadata once per browser session for real
 * language & update-date badges on project cards, failing silently if offline
 * or rate-limited.
 */
export function useGitHubRepoMap() {
  const [repoMap, setRepoMap] = useState(() => readCachedRepos() || {});

  useEffect(() => {
    if (Object.keys(repoMap).length > 0) return undefined;

    let cancelled = false;
    fetch(GITHUB_API_URL, {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(res => {
        if (!res.ok) throw new Error("GitHub API unavailable");
        return res.json();
      })
      .then(list => {
        if (cancelled || !Array.isArray(list)) return;
        const map = {};
        for (const repo of list) {
          if (!repo?.name) continue;
          map[repo.name.toLowerCase()] = {
            language: repo.language || null,
            stars: Number(repo.stargazers_count || 0),
            updatedAt: repo.pushed_at || repo.updated_at || null
          };
        }
        try {
          window.sessionStorage.setItem(GITHUB_REPOS_CACHE_KEY, JSON.stringify(map));
        } catch {
          // Ignore storage quota errors
        }
        setRepoMap(map);
      })
      .catch(() => {
        // Silent fallback when offline or rate-limited
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    getRepoMeta: githubUrl => repoMap[extractRepoName(githubUrl)] || null
  };
}

export function formatRepoUpdated(isoDate) {
  if (!isoDate) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric"
    }).format(new Date(isoDate));
  } catch {
    return "";
  }
}
