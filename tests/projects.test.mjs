import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../out/index.html", import.meta.url), "utf8");
const work = html.match(/<section[^>]*id="work"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
const cards = [...work.matchAll(/<article\b[^>]*class="(?:project|feature-card)[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
const projectCard = (href) => cards.find(card => card.includes(`href="${href}"`)) ?? "";

test("offers the current music analysis, plug-in and automation repositories", () => {
  for (const repo of ["TrackMate", "karaoke-battle", "HT-76", "HT-1B", "ai-interview", "music-detection", "JS_Inflator", "auto-mr", "ktv-charts", "duet-arranger", "Semitone", "plugin-analyzer", "software-salary", "ai-career", "ai-werewolf", "qlib-tw"]) {
    assert.ok(work.includes(`href="https://github.com/Hikari-Tsai/${repo}"`), `${repo} needs a working project destination`);
  }
  const plugin = projectCard("https://github.com/Hikari-Tsai/JS_Inflator");
  assert.ok(plugin.includes("開源"), "Do not present the upstream audio core as an original implementation");
  assert.ok(plugin.includes("PACE") && plugin.includes("未實測") && plugin.includes("Pro Tools"), "Distinguish signing verification from host compatibility testing");
});

test("keeps private work unlinked and existing credentials intact", () => {
  assert.ok(work.includes("web-pinn") && work.includes("rag"));
  assert.ok(!work.includes('href="https://github.com/Hikari-Tsai/web-pinn"'));
  assert.ok(!work.includes('href="https://github.com/Hikari-Tsai/rag"'));
  assert.equal((html.match(/class="cert-card"/g) ?? []).length, 3);
});

test("presents PIE as private work without linking organization repositories", () => {
  const privateProjects = [...work.matchAll(/<article\b[^>]*class="project project-private"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  const pie = privateProjects.find(project => /<h3>PIE<\/h3>/.test(project));
  assert.ok(pie, "PIE belongs in the non-clickable private project list");
  assert.doesNotMatch(pie, /<a\b/);
  assert.doesNotMatch(html, /href="https:\/\/github\.com\/itri-(?:ai-team|aiteam)\//);
});

test("experience numbers continue correctly after the ninth card", () => {
  const labels = [...html.matchAll(/class="experience-meta"><span>(\d+)<\/span>/g)].map(match => match[1]);
  assert.ok(labels.length >= 10, "The recent development experience should be present");
  assert.equal(labels[9], "10");
  assert.equal(new Set(labels).size, labels.length);
});


test("links the Hugging Face Spaces and credits upstream models with licence limits", () => {
  const spaces = projectCard("https://huggingface.co/aaatmy");
  assert.ok(spaces, "The Hugging Face profile needs a project card");
  assert.ok(spaces.includes("上游") && spaces.includes("非商業"), "Mirrored ONNX models must be credited and licence-limited");
  assert.ok(html.includes('href="https://huggingface.co/aaatmy"'));
});

test("keeps disclaimers on finance, salary and theory-derived projects", () => {
  assert.ok(projectCard("https://github.com/Hikari-Tsai/qlib-tw").includes("非投資建議"));
  assert.ok(projectCard("https://github.com/Hikari-Tsai/software-salary").includes("未經查證"));
  const semitone = projectCard("https://github.com/Hikari-Tsai/Semitone");
  assert.ok(semitone.includes("LΛMPLIGHT") && semitone.includes("非官方"));
  assert.ok(projectCard("https://github.com/Hikari-Tsai/karaoke-battle").includes("尚未開放"), "Battle mode is not released yet");
});

test("does not showcase client deliverables without permission", () => {
  for (const repo of ["warranty-form", "megaforce", "mitake-sms-tool"]) {
    assert.ok(!work.includes(`Hikari-Tsai/${repo}"`), `${repo} is client or private work`);
  }
});

test("links every public project to its GitHub, live site and Hugging Face pages", () => {
  const expected = {
    "karaoke-battle": ["https://hikari-tsai.github.io/karaoke-battle/", "https://huggingface.co/spaces/aaatmy/lyrics-aligner", "/releases/latest"],
    "TrackMate": ["https://huggingface.co/spaces/aaatmy/pe-av-instrument-recognition", "/releases/latest"],
    "music-detection": ["https://hikari-tsai.github.io/music-detection/", "https://huggingface.co/spaces/aaatmy/bpm-detector", "https://huggingface.co/spaces/aaatmy/key-detector", "https://huggingface.co/spaces/aaatmy/pitch-to-midi"],
    "ktv-charts": ["https://hikari-tsai.github.io/ktv-charts/", "https://huggingface.co/spaces/aaatmy/essentia-music-tagger"],
    "duet-arranger": ["https://hikari-tsai.github.io/duet-arranger/", "https://huggingface.co/spaces/aaatmy/duet-arranger", "https://huggingface.co/aaatmy/duet-arranger"],
    "HT-1B": ["https://hikari-tsai.github.io/HT-1B/", "https://huggingface.co/aaatmy/cl1b-s6-tfilm-onnx"],
    "Semitone": ["https://hikari-tsai.github.io/Semitone/"],
    "ai-interview": ["https://hikari-tsai.github.io/ai-interview/"],
  };
  for (const [repo, hrefs] of Object.entries(expected)) {
    const card = projectCard(`https://github.com/Hikari-Tsai/${repo}`);
    assert.ok(card, `${repo} card missing`);
    for (const href of hrefs) assert.ok(card.includes(href), `${repo} should link ${href}`);
  }
});

test("every public project card exposes its links as separate anchors, private ones none", () => {
  assert.ok(cards.length >= 20);
  for (const card of cards) {
    const anchors = (card.match(/<a\b/g) ?? []).length;
    if (card.includes("private-badge")) assert.equal(anchors, 0);
    else assert.ok(anchors >= 2, "title link plus at least one link chip");
  }
});

test("experience cards link the projects they mention", () => {
  const experienceSection = html.match(/<section[^>]*id="experience"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  for (const href of ["https://github.com/Hikari-Tsai/TrackMate", "https://github.com/Hikari-Tsai/karaoke-battle", "https://github.com/Hikari-Tsai/HT-1B", "https://github.com/Hikari-Tsai/plugin-analyzer", "https://huggingface.co/aaatmy/roformer-instrumental-ft", "https://github.com/Hikari-Tsai/auto-mr"]) {
    assert.ok(experienceSection.includes(`href="${href}"`), `experience should link ${href}`);
  }
});

test("project filters render with every project visible by default", () => {
  assert.match(work, /role="group" aria-label="依類別篩選作品"/);
  assert.match(work, /<button[^>]*aria-pressed="true"[^>]*>全部/);
  assert.doesNotMatch(work, /<article\b[^>]*class="project[^"]*"[^>]*hidden/);
});

test("features eleven projects with lazy-loaded screenshots that exist in the export", () => {
  const featured = [...work.matchAll(/<article\b[^>]*class="feature-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  assert.equal(featured.length, 11);
  for (const repo of ["plugin-analyzer", "ai-interview", "software-salary", "duet-arranger", "svs-video"]) {
    assert.ok(featured.some(card => card.includes(`href="https://github.com/Hikari-Tsai/${repo}"`)), `${repo} should be featured`);
  }
  for (const card of featured) {
    const img = card.match(/<img\b[^>]*>/)?.[0] ?? "";
    assert.match(img, /loading="lazy"/);
    assert.match(img, /alt="[^"]{8,}"/, "Screenshots need descriptive alt text");
    const src = img.match(/src="\/code-portfolio\/(featured\/[^"]+\.webp)"/)?.[1];
    assert.ok(src && existsSync(new URL(`../out/${src}`, import.meta.url)), `missing screenshot ${src}`);
    assert.ok((card.match(/<a\b/g) ?? []).length >= 2);
  }
});

test("animated featured cards fall back to a still image for reduced motion", () => {
  const featured = [...work.matchAll(/<article\b[^>]*class="feature-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  const animated = featured.filter(card => card.includes("<picture>"));
  for (const repo of ["karaoke-battle", "TrackMate", "HT-76", "plugin-analyzer", "svs-video"]) {
    assert.ok(animated.some(card => card.includes(`href="https://github.com/Hikari-Tsai/${repo}"`)), `${repo} should be animated`);
  }
  for (const card of animated) {
    const still = card.match(/<source media="\(prefers-reduced-motion: reduce\)" srcSet="\/code-portfolio\/(featured\/[^"]+\.webp)"/)?.[1];
    const moving = card.match(/<img\b[^>]*src="\/code-portfolio\/(featured\/[^"]+-anim\.webp)"/)?.[1];
    assert.ok(still && moving && still !== moving, "each animation needs a separate still fallback");
    for (const file of [still, moving]) assert.ok(existsSync(new URL(`../out/${file}`, import.meta.url)), `missing ${file}`);
  }
});

test("project titles are followed by synced GitHub star counts with an icon, hiding zero and single stars", () => {
  const stars = JSON.parse(readFileSync(new URL("../data/github-stars.json", import.meta.url), "utf8"));
  assert.ok(Object.keys(stars).length > 0 && Object.values(stars).every(Number.isInteger), "star data must be a repo → integer map");
  assert.doesNotMatch(html, /class="link-chip[^"]*"[^>]*>(?:(?!<\/a>)[\s\S])*star-badge/, "stars belong next to titles, not inside link chips");
  let shown = 0;
  for (const card of cards) {
    const repo = card.match(/class="link-chip link-github" href="https:\/\/github\.com\/Hikari-Tsai\/([^"/]+)"/)?.[1];
    if (!repo) continue;
    const titleRow = card.match(/<div class="title-row">([\s\S]*?)<\/div>/)?.[1] ?? "";
    assert.doesNotMatch(titleRow.match(/<h3>[\s\S]*?<\/h3>/)?.[0] ?? "", /star-badge/, `${repo} heading should hold only the name`);
    const badge = titleRow.match(/<\/h3><span class="star-badge"[^>]*>\s*<svg[\s\S]*?<\/svg><span aria-hidden="true">([^<]+)<\/span><span class="sr-only">(\d+) 顆 GitHub 星星<\/span>/);
    const count = stars[repo] ?? 0;
    if (count >= 2) {
      assert.equal(Number(badge?.[2]), count, `${repo} title should announce ${count} stars`);
      assert.equal(badge[1], count < 1000 ? String(count) : badge[1], "counts under 1000 are shown in full");
      assert.match(badge[1], /^\d+(\.\d)?k?$/, "large counts are abbreviated like 1.2k");
      shown++;
    } else {
      assert.equal(badge, null, `${repo} has ${count} star(s) and should not show a badge`);
    }
  }
  assert.ok(shown > 0, "at least one project should show its star count");
});
