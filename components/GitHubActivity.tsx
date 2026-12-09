"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
}

const CACHE_KEY = "github_repos_cache";
const CACHE_TTL = 60 * 60 * 1000;

function formatRelativeTime(dateString: string): string {
  const diff = Math.max(0, (Date.now() - new Date(dateString).getTime()) / 1000);
  const days = Math.floor(diff / 86400);

  if (days === 0) return "Updated today";
  if (days === 1) return "Updated yesterday";
  if (days < 30) return `Updated ${days}d ago`;

  const months = Math.floor(days / 30);
  if (months === 1) return "Updated 1mo ago";
  if (months < 12) return `Updated ${months}mo ago`;

  const years = Math.floor(days / 365);
  return `Updated ${years}y ago`;
}

export default function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[] | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { timestamp, data } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL && Array.isArray(data) && data.length > 0) {
            if (active) setRepos(data);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(
          "https://api.github.com/users/rahulx-dev/repos?sort=pushed&per_page=100"
        );
        if (!res.ok) return;
        const data: Array<Repo & { fork: boolean }> = await res.json();
        if (!Array.isArray(data)) return;

        const valid = data
          .filter((r) => !r.fork && r.name.toLowerCase() !== "rahulx-dev")
          .slice(0, 4)
          .map((r) => ({
            id: r.id,
            name: r.name,
            html_url: r.html_url,
            description: r.description,
            language: r.language,
            pushed_at: r.pushed_at,
          }));

        if (valid.length > 0 && active) {
          setRepos(valid);
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: valid })
            );
          } catch {
            // Ignore quota errors
          }
        }
      } catch {
        // Hide silently if GitHub API is unreachable
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  if (!repos || repos.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="github-heading"
      className="py-24 sm:py-32 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto"
    >
      <SectionHeader
        id="github-heading"
        number="04"
        label="RECENTLY ON GITHUB"
        title="GITHUB"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {repos.map((repo, index) => (
          <ScrollReveal key={repo.id} delay={index * 0.08}>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                    {repo.name}
                  </h3>
                  <span
                    className="font-mono-label text-xs text-[#8F8F8F] group-hover:text-white transition-all duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>

                {repo.description && (
                  <p className="font-body text-sm text-[#A3A3A3] mb-6 leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#262626] font-mono-label text-xs text-[#8F8F8F]">
                <span>{repo.language || "CODE"}</span>
                <span>{formatRelativeTime(repo.pushed_at)}</span>
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
