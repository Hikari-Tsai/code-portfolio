// Fetch star counts for the owner's public GitHub repos into data/github-stars.json.
// Run by .github/workflows/sync-stars.yml once a day; also safe to run locally.
// The file only changes when a count changes, so the workflow commits nothing on quiet days.
import { readFileSync, writeFileSync } from "node:fs";

const OWNER = "Hikari-Tsai";
const out = new URL("../data/github-stars.json", import.meta.url);
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { Accept: "application/vnd.github+json", "User-Agent": "code-portfolio-star-sync" };
if (token) headers.Authorization = `Bearer ${token}`;

const stars = {};
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/users/${OWNER}/repos?type=owner&per_page=100&page=${page}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
  const repos = await res.json();
  for (const repo of repos) if (!repo.private) stars[repo.name] = repo.stargazers_count;
  if (repos.length < 100) break;
}
if (!Object.keys(stars).length) throw new Error("No public repos returned; refusing to overwrite star data");

const sorted = Object.fromEntries(Object.entries(stars).sort(([a], [b]) => a.localeCompare(b)));
const next = `${JSON.stringify(sorted, null, 2)}\n`;
let prev = "";
try { prev = readFileSync(out, "utf8"); } catch {}
if (prev === next) {
  console.log("Star counts unchanged");
} else {
  writeFileSync(out, next);
  console.log(`Updated star counts for ${Object.keys(sorted).length} repos`);
}
