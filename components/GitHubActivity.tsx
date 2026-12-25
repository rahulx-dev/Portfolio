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

  if (days === 0) return "UPDATED TODAY";
  if (days === 1) return "UPDATED YESTERDAY";
  if (days < 30) return `UPDATED ${days}D AGO`;

  const months = Math.floor(days / 30);
  if (months === 1) return "UPDATED 1MO AGO";
  if (months < 12) return `UPDATED ${months}MO AGO`;

  const years = Math.floor(days / 365);
  return `UPDATED ${years}Y AGO`;
}

export default function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { timestamp, data } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL && Array.isArray(data) && data.length > 0) {
            if (active) {
              setRepos(data);
              setStatus("ready");
            }
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4500);

      try {
        const res = await fetch(
          "https://api.github.com/users/rahulx-dev/repos?sort=pushed&per_page=100",
          { signal: controller.signal }
        );
        clearTimeout(timeoutId);
        if (!res.ok) {
          if (active) setStatus("fallback");
          return;
        }
        const data: Array<Repo & { fork: boolean }> = await res.json();
        if (!Array.isArray(data)) {
          if (active) setStatus("fallback");
          return;
        }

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
          setStatus("ready");
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: valid })
            );
          } catch {
            // Ignore quota errors
          }
        } else if (active) {
          setStatus("fallback");
        }
      } catch {
        if (active) setStatus("fallback");
      } finally {
        clearTimeout(timeoutId);
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="py-14 sm:py-20 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto scroll-mt-20"
    >
      <SectionHeader
        id="github-heading"
        number="03"
        label="RECENTLY ON GITHUB"
        title="GITHUB"
        actionHref="https://github.com/rahulx-dev"
        actionLabel="VIEW PROFILE ↗"
      />

      {status === "loading" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-busy="true" aria-label="Loading GitHub repositories">
          {[0, 1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="min-h-[168px] bg-[#141414] border border-[#262626] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="h-6 w-40 bg-[#1F1F1F] mb-3" />
                <div className="h-4 w-full bg-[#1A1A1A] mb-2" />
                <div className="h-4 w-3/4 bg-[#1A1A1A]" />
              </div>
              <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
                <div className="h-3 w-20 bg-[#1F1F1F]" />
                <div className="h-3 w-24 bg-[#1F1F1F]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {status === "ready" && repos && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo, index) => (
            <ScrollReveal key={repo.id} delay={index * 0.06}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[168px] h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#A3E635] transition-colors break-words">
                      {repo.name}
                    </h3>
                    <span
                      className="font-heading text-xl text-[#A3E635] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 leading-none"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>

                  <p className="font-body text-sm text-[#C8C8C8] mb-5 leading-relaxed line-clamp-2">
                    {repo.description?.trim() ||
                      `Open-source ${repo.language ? `${repo.language} ` : ""}project repository on GitHub.`}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#262626] font-mono-label text-xs text-[#B5B5B5]">
                  <span>{(repo.language || "CODE").toUpperCase()}</span>
                  <span>{formatRelativeTime(repo.pushed_at)}</span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      )}

      {status === "fallback" && (
        <a
          href="https://github.com/rahulx-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="group min-h-[168px] bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <p className="font-mono-label text-xs text-[#A3E635] tracking-widest mb-2">
              GITHUB.COM/RAHULX-DEV
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2">
              Explore open-source repositories
            </h3>
            <p className="font-body text-sm sm:text-base text-[#C8C8C8]">
              View Android, React Native, and Next.js source code directly on GitHub.
            </p>
          </div>
          <span
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs font-bold tracking-wider rounded-full shrink-0 self-start sm:self-center"
          >
            OPEN GITHUB ↗
          </span>
        </a>
      )}
    </section>
  );
}
