"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { categories, type Category, type Project, type ProjectLink } from "./content";
import githubStars from "../data/github-stars.json";

type Stars = Record<string, number>;

// Star counts render first from the daily snapshot (.github/workflows/sync-stars.yml), so the static
// HTML and hydration match. When the work section comes near the viewport, the browser asks the public
// GitHub API once — no token, so 60 requests per hour per visitor IP — and caches the answer for the
// session. If that request fails or is rate-limited, the snapshot stays. A single star is usually the
// owner's own, so it stays hidden.
const MIN_STARS_SHOWN = 2;
const STAR_CACHE_KEY = "gh-stars-v1";
const STAR_CACHE_MS = 15 * 60 * 1000;
const snapshotStars = githubStars as Stars;
let liveStars: Stars = snapshotStars;
let starFetchStarted = false;
const starListeners = new Set<() => void>();

function publishStars(stars: Stars) {
  liveStars = { ...snapshotStars, ...stars };
  starListeners.forEach((listener) => listener());
}

async function fetchLiveStars() {
  try {
    const res = await fetch("https://api.github.com/users/Hikari-Tsai/repos?type=owner&per_page=100", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const repos = (await res.json()) as { name: string; stargazers_count: number }[];
    const stars = Object.fromEntries(repos.map((repo) => [repo.name, repo.stargazers_count]));
    try { sessionStorage.setItem(STAR_CACHE_KEY, JSON.stringify({ at: Date.now(), stars })); } catch {}
    publishStars(stars);
  } catch {}
}

function startLiveStars() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(STAR_CACHE_KEY) ?? "null") as { at: number; stars: Stars } | null;
    if (cached && Date.now() - cached.at < STAR_CACHE_MS) return publishStars(cached.stars);
  } catch {}
  const work = document.getElementById("work");
  if (!work || !("IntersectionObserver" in window)) return void fetchLiveStars();
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    void fetchLiveStars();
  }, { rootMargin: "200px 0px" });
  observer.observe(work);
}

function subscribeStars(listener: () => void) {
  starListeners.add(listener);
  if (!starFetchStarted) {
    starFetchStarted = true;
    queueMicrotask(startLiveStars);
  }
  return () => { starListeners.delete(listener); };
}

// 1234 → "1.2k", matching how GitHub abbreviates counts.
const compactNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const formatStars = (stars: number) => compactNumber.format(stars).toLowerCase();

const useStars = () => useSyncExternalStore(subscribeStars, () => liveStars, () => snapshotStars);

const starCount = (link: ProjectLink, stars: Stars) => {
  if (link.kind !== "github") return 0;
  const repo = link.href.match(/^https:\/\/github\.com\/Hikari-Tsai\/([^/]+)$/)?.[1];
  return repo ? (stars[repo] ?? 0) : 0;
};

const linkIcon: Record<ProjectLink["kind"], string> = {
  github: "GH",
  site: "WEB",
  release: "DL",
  space: "HF",
  model: "HF",
  hf: "HF",
};

export function LinkChips({ links, owner }: { links: ProjectLink[]; owner: string }) {
  if (!links.length) return null;
  return (
    <ul className="link-chips" aria-label={`${owner} 的連結`}>
      {links.map((link) => (
        <li key={link.href}>
          <a className={`link-chip link-${link.kind}`} href={link.href} target="_blank" rel="noreferrer">
            <i aria-hidden="true">{linkIcon[link.kind]}</i>
            {link.label}
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// GitHub's star-fill octicon (MIT).
const StarIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
  </svg>
);

function StarBadge({ project }: { project: Project }) {
  const allStars = useStars();
  const githubLink = project.links.find((link) => link.kind === "github");
  const stars = githubLink ? starCount(githubLink, allStars) : 0;
  if (stars < MIN_STARS_SHOWN) return null;
  return (
    <span className="star-badge" title={`GitHub 星星數：${stars}`}>
      <StarIcon />
      <span aria-hidden="true">{formatStars(stars)}</span>
      <span className="sr-only">{`${stars} 顆 GitHub 星星`}</span>
    </span>
  );
}

const featuredOrder = [
  "karaoke-battle", "TrackMate",
  "HT-76", "plugin-analyzer",
  "music-detection", "ktv-charts", "duet-arranger",
  "Semitone", "svs-video", "ai-interview", "software-salary",
];

function FeatureCard({ project, basePath, index }: { project: Project; basePath: string; index: number }) {
  const feature = project.featured!;
  const primary = project.links[0];
  return (
    <article className="feature-card">
      <figure className={`feature-media${feature.fit ? ` is-${feature.fit}` : ""}`}>
        {feature.animated ? (
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={`${basePath}/${feature.image}`} />
            <Image src={`${basePath}/${feature.animated}`} alt={feature.alt} width={1200} height={750} loading="lazy" unoptimized />
          </picture>
        ) : (
          <Image src={`${basePath}/${feature.image}`} alt={feature.alt} width={1200} height={750} loading="lazy" unoptimized />
        )}
      </figure>
      <div className="feature-body">
        <div className="feature-meta"><span>{String(index + 1).padStart(2, "0")}</span><small>{project.type}</small></div>
        <div className="title-row">
          <h3><a href={primary.href} target="_blank" rel="noreferrer">{project.name}</a></h3>
          <StarBadge project={project} />
        </div>
        <p>{project.description}</p>
        <LinkChips links={project.links} owner={project.name} />
        <ul className="project-stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </article>
  );
}

export default function ProjectExplorer({ projects: allProjects, basePath }: { projects: Project[]; basePath: string }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const featured = featuredOrder.map((name) => allProjects.find((p) => p.name === name && p.featured)).filter((p): p is Project => Boolean(p));
  const projects = allProjects.filter((p) => !featured.includes(p));
  const count = (id: Category | "all") => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);
  const shown = count(filter);

  return (
    <>
      <div className="feature-grid">
        {featured.map((project, index) => <FeatureCard key={project.name} project={project} basePath={basePath} index={index} />)}
      </div>
      <div className="more-head">
        <h3>更多作品</h3>
        <p>其他公開專案與私有工作，可依類別篩選。</p>
      </div>
      <div className="project-filters" role="group" aria-label="依類別篩選作品">
        {categories.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} disabled={count(id) === 0}>
            {label}
            <small>{count(id)}</small>
          </button>
        ))}
        <p className="filter-status" role="status">顯示 {shown} 項</p>
      </div>
      <div className="project-list">
        {projects.map((project, index) => {
          const primary = project.links[0];
          const isPrivate = !primary;
          return (
            <article
              className={isPrivate ? "project project-private" : "project"}
              key={project.name}
              data-category={project.category}
              hidden={filter !== "all" && project.category !== filter}
            >
              <span className="project-index">{String(index + featured.length + 1).padStart(2, "0")}</span>
              <div className="project-title">
                <small>{project.type}</small>
                <div className="title-row">
                  <h3>
                    {primary ? <a href={primary.href} target="_blank" rel="noreferrer">{project.name}</a> : project.name}
                  </h3>
                  <StarBadge project={project} />
                </div>
              </div>
              <div className="project-body">
                <p>{project.description}</p>
                {isPrivate ? (
                  <span className="private-badge">{project.visibility}</span>
                ) : (
                  <LinkChips links={project.links} owner={project.name} />
                )}
              </div>
              <ul className="project-stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </>
  );
}
