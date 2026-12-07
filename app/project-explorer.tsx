"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, type Category, type Project, type ProjectLink } from "./content";
import githubStars from "../data/github-stars.json";

// Refreshed daily by .github/workflows/sync-stars.yml. A single star is usually the owner's own, so it stays hidden.
const MIN_STARS_SHOWN = 2;
const starCount = (link: ProjectLink) => {
  if (link.kind !== "github") return 0;
  const repo = link.href.match(/^https:\/\/github\.com\/Hikari-Tsai\/([^/]+)$/)?.[1];
  return repo ? ((githubStars as Record<string, number>)[repo] ?? 0) : 0;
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
      {links.map((link) => {
        const stars = starCount(link);
        return (
          <li key={link.href}>
            <a className={`link-chip link-${link.kind}`} href={link.href} target="_blank" rel="noreferrer">
              <i aria-hidden="true">{linkIcon[link.kind]}</i>
              {link.label}
              {stars >= MIN_STARS_SHOWN && (
                <b className="link-stars"><em aria-hidden="true">★</em>{stars}<small className="sr-only"> 顆星</small></b>
              )}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        );
      })}
    </ul>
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
        <Image src={`${basePath}/${feature.image}`} alt={feature.alt} width={1200} height={750} loading="lazy" unoptimized />
      </figure>
      <div className="feature-body">
        <div className="feature-meta"><span>{String(index + 1).padStart(2, "0")}</span><small>{project.type}</small></div>
        <h3><a href={primary.href} target="_blank" rel="noreferrer">{project.name}</a></h3>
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
                <h3>
                  {primary ? (
                    <a href={primary.href} target="_blank" rel="noreferrer">{project.name}</a>
                  ) : (
                    project.name
                  )}
                </h3>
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
