const stories = window.fieldNotesStories;
const usefulLinks = window.fieldNotesUsefulLinks;

const view = document.querySelector("#view");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const appLayout = document.querySelector(".app-layout");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const categories = ["All stories", "Build logs", "Ideas", "Everyday"];
const STORIES_PER_PAGE = 5;
const ARTICLE_CONTENT_CACHE_LIMIT = 5;
const articleContentRequests = new Map();
const articleContentCache = new Map();
window.fieldNotesArticles = window.fieldNotesArticles || Object.create(null);
const socialProfiles = [
  { name: "GitHub", handle: "@vishwaspofficial", url: "https://github.com/vishwaspofficial", key: "github" },
  { name: "Instagram", handle: "@vishwaspofficial", url: "https://www.instagram.com/vishwaspofficial/", key: "instagram" },
  { name: "YouTube", handle: "@vishwaspofficial", url: "https://www.youtube.com/@vishwaspofficial", key: "youtube" },
  { name: "Twitch", handle: "@vishwaspofficial", url: "https://www.twitch.tv/vishwaspofficial/", key: "twitch" },
  { name: "X / Twitter", handle: "@vishwaspoffic", url: "https://x.com/vishwaspoffic", key: "x" },
  { name: "Threads", handle: "@vishwaspofficial", url: "https://www.threads.com/@vishwaspofficial", key: "threads" },
  { name: "LinkedIn", handle: "Vishwas P", url: "https://www.linkedin.com/in/vishwas-p-45bbb2365/", key: "linkedin" },
  { name: "Discord", handle: "vishwaspofficial", key: "discord" }
];
const youtubeVideosUrl = "https://www.youtube.com/@vishwaspofficial/videos";
const recentVlogs = [
  { title: "A day in my life", cover: "a day in the life", className: "vlog-thumb-1", url: youtubeVideosUrl, isSample: true },
  { title: "Building something from scratch", cover: "build with me", className: "vlog-thumb-2", url: youtubeVideosUrl, isSample: true },
  { title: "A little behind the scenes", cover: "behind the scenes", className: "vlog-thumb-3", url: youtubeVideosUrl, isSample: true },
  { title: "My current setup and tools", cover: "my setup", className: "vlog-thumb-4", url: youtubeVideosUrl, isSample: true },
  { title: "Weekend notes and new ideas", cover: "weekend vlog", className: "vlog-thumb-5", url: youtubeVideosUrl, isSample: true },
  { title: "The little project I kept putting off", cover: "finally starting", className: "vlog-thumb-6", url: youtubeVideosUrl, isSample: true },
  { title: "A slow weekend reset", cover: "slow weekend", className: "vlog-thumb-7", url: youtubeVideosUrl, isSample: true },
  { title: "Things I learned this month", cover: "monthly recap", className: "vlog-thumb-8", url: youtubeVideosUrl, isSample: true },
  { title: "Making my desk work better", cover: "desk refresh", className: "vlog-thumb-9", url: youtubeVideosUrl, isSample: true },
  { title: "Trying a new creative routine", cover: "new routine", className: "vlog-thumb-10", url: youtubeVideosUrl, isSample: true }
];
const projects = window.fieldNotesProjects;
let activeCategory = "All stories";
let query = "";
let currentStoryPage = 1;
let activeBanner = 0;
let bannerTimer = null;

function getSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem("fieldnotes-saved") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Could not read saved stories from local storage.", error);
    return [];
  }
}

function setSaved(slug, shouldSave) {
  const saved = new Set(getSaved());
  if (shouldSave) saved.add(slug);
  else saved.delete(slug);
  try {
    localStorage.setItem("fieldnotes-saved", JSON.stringify([...saved]));
  } catch (error) {
    console.warn("Could not save this story in local storage.", error);
  }
}

function getVotes() {
  try {
    const votes = JSON.parse(localStorage.getItem("fieldnotes-votes") || "{}");
    if (!votes || typeof votes !== "object" || Array.isArray(votes)) return {};
    return Object.fromEntries(
      Object.entries(votes).filter(([, vote]) => vote === "like" || vote === "dislike")
    );
  } catch (error) {
    console.warn("Could not read story votes from local storage.", error);
    return {};
  }
}

function getVote(slug) {
  const votes = getVotes();
  return Object.prototype.hasOwnProperty.call(votes, slug) ? votes[slug] : null;
}

function setVote(slug, vote) {
  const votes = getVotes();
  if (vote) votes[slug] = vote;
  else delete votes[slug];
  try {
    localStorage.setItem("fieldnotes-votes", JSON.stringify(votes));
    return true;
  } catch (error) {
    console.warn("Could not save this story vote in local storage.", error);
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function storyMatches(story, search) {
  const keywords = Array.isArray(story.keywords) ? story.keywords.join(" ") : "";
  const haystack = `${story.title} ${story.topic} ${story.excerpt} ${keywords}`.toLowerCase();
  return haystack.includes(search.toLowerCase());
}

function blogAssetPath(source, extensions) {
  const prefix = "./assets/blog-media/";
  if (typeof source !== "string" || !source.startsWith(prefix)) return null;

  const filename = source.slice(prefix.length);
  if (
    !/^[A-Za-z0-9._/-]+$/.test(filename) ||
    filename.split("/").some((part) => !part || part === "." || part === "..")
  ) {
    return null;
  }

  const extension = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  return extensions.includes(extension) ? source : null;
}

function blogMediaError(message) {
  return `<p class="blog-content-error" role="alert">${escapeHtml(message)}</p>`;
}

function figureCaption(caption) {
  return typeof caption === "string" && caption.trim()
    ? `<figcaption>${escapeHtml(caption.trim())}</figcaption>`
    : "";
}

function wrapDiagramLabel(label, maxCharacters = 24) {
  const words = label.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    let remaining = word;
    while (remaining.length > maxCharacters) {
      if (line) {
        lines.push(line);
        line = "";
      }
      lines.push(remaining.slice(0, maxCharacters));
      remaining = remaining.slice(maxCharacters);
    }

    if (line && `${line} ${remaining}`.length > maxCharacters) {
      lines.push(line);
      line = remaining;
    } else {
      line = line ? `${line} ${remaining}` : remaining;
    }
  }

  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function buildMermaidFlowchart(source, diagramIndex, accessibleTitle) {
  if (typeof source !== "string" || source.length > 8000) {
    return { error: "Mermaid source must be text no longer than 8,000 characters." };
  }

  const lines = source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("%%"));
  const header = lines[0]?.match(/^(?:flowchart|graph)\s+(TD|TB|BT|LR|RL)$/i);
  if (!header) {
    return { error: "Start with flowchart TD, flowchart LR, or another supported direction." };
  }

  const direction = header[1].toUpperCase();
  const nodes = new Map();
  const edges = [];

  function addNode(token) {
    const match = token.match(
      /^([A-Za-z][A-Za-z0-9_-]{0,31})(?:\[([^\]\r\n]{1,120})\]|\{([^}\r\n]{1,120})\}|\(([^)\r\n]{1,120})\))?$/
    );
    if (!match) return { error: `Unsupported node syntax: ${token}` };

    const [, id, boxLabel, decisionLabel, roundedLabel] = match;
    const label = boxLabel ?? decisionLabel ?? roundedLabel;
    const shape = decisionLabel ? "decision" : roundedLabel ? "rounded" : "box";
    if (!nodes.has(id)) nodes.set(id, { id, label: label || id, shape });
    else if (label) nodes.set(id, { id, label, shape });
    return { id };
  }

  for (const [lineIndex, rawLine] of lines.slice(1).entries()) {
    const line = rawLine.replace(/;$/, "").trim();
    const arrow = line.match(/-->|-\.->|==>/);

    if (!arrow) {
      const node = addNode(line);
      if (node.error) return { error: `Line ${lineIndex + 2}: ${node.error}` };
      continue;
    }

    if (line.slice(arrow.index + arrow[0].length).match(/-->|-\.->|==>/)) {
      return { error: `Line ${lineIndex + 2}: use one connection per line.` };
    }

    const from = addNode(line.slice(0, arrow.index).trim());
    let rightSide = line.slice(arrow.index + arrow[0].length).trim();
    let label = "";
    const edgeLabel = rightSide.match(/^\|([^|]{1,80})\|\s*(.+)$/);
    if (edgeLabel) {
      label = edgeLabel[1].trim();
      rightSide = edgeLabel[2].trim();
    }
    const to = addNode(rightSide);

    if (from.error || to.error) {
      return { error: `Line ${lineIndex + 2}: ${from.error || to.error}` };
    }
    edges.push({ from: from.id, to: to.id, label, style: arrow[0] });
  }

  if (!nodes.size) return { error: "Add at least one node to the flowchart." };
  if (nodes.size > 40 || edges.length > 60) {
    return { error: "This flowchart is too large; keep it to 40 nodes and 60 connections." };
  }

  const outgoing = new Map([...nodes.keys()].map((id) => [id, []]));
  for (const edge of edges) {
    outgoing.get(edge.from).push(edge.to);
  }

  const levels = new Map();
  function assignLevels(startIds, startLevel = 0) {
    const queue = [];
    for (const id of startIds) {
      if (!levels.has(id)) {
        levels.set(id, startLevel);
        queue.push(id);
      }
    }

    let queueIndex = 0;
    while (queueIndex < queue.length) {
      const id = queue[queueIndex++];
      for (const next of outgoing.get(id)) {
        if (!levels.has(next)) {
          levels.set(next, levels.get(id) + 1);
          queue.push(next);
        }
      }
    }
  }

  const incoming = new Set(edges.map((edge) => edge.to));
  assignLevels([...nodes.keys()].filter((id) => !incoming.has(id)));
  for (const id of nodes.keys()) {
    if (!levels.has(id)) assignLevels([id]);
  }

  const vertical = direction === "TD" || direction === "TB" || direction === "BT";
  const reverse = direction === "BT" || direction === "RL";
  const maxLevel = Math.max(...levels.values());
  const layers = Array.from({ length: maxLevel + 1 }, () => []);
  for (const node of nodes.values()) {
    const visualLevel = reverse ? maxLevel - levels.get(node.id) : levels.get(node.id);
    node.lines = wrapDiagramLabel(node.label);
    node.width = 220;
    node.height = Math.max(62, node.lines.length * 20 + 26);
    layers[visualLevel].push(node);
  }

  const margin = 32;
  const nodeGap = 54;
  const layerGap = 82;
  let width;
  let height;

  if (vertical) {
    const layerWidths = layers.map((layer) => layer.length * 220 + Math.max(0, layer.length - 1) * nodeGap);
    const contentWidth = Math.max(...layerWidths);
    width = contentWidth + margin * 2;
    let y = margin;
    for (const layer of layers) {
      const layerHeight = Math.max(...layer.map((node) => node.height));
      const layerWidth = layer.length * 220 + Math.max(0, layer.length - 1) * nodeGap;
      let x = margin + (contentWidth - layerWidth) / 2;
      for (const node of layer) {
        node.x = x;
        node.y = y + (layerHeight - node.height) / 2;
        x += node.width + nodeGap;
      }
      y += layerHeight + layerGap;
    }
    height = y - layerGap + margin;
  } else {
    const layerHeights = layers.map((layer) =>
      layer.reduce((total, node) => total + node.height, 0) + Math.max(0, layer.length - 1) * nodeGap
    );
    const contentHeight = Math.max(...layerHeights);
    width = layers.length * 220 + Math.max(0, layers.length - 1) * layerGap + margin * 2;
    height = contentHeight + margin * 2;
    let x = margin;
    for (const layer of layers) {
      const layerHeight = layer.reduce((total, node) => total + node.height, 0) + Math.max(0, layer.length - 1) * nodeGap;
      let y = margin + (contentHeight - layerHeight) / 2;
      for (const node of layer) {
        node.x = x;
        node.y = y;
        y += node.height + nodeGap;
      }
      x += 220 + layerGap;
    }
  }

  const nodePositions = new Map([...nodes.values()].map((node) => [node.id, node]));
  const markerId = `blog-diagram-arrow-${diagramIndex}`;
  const edgeMarkup = edges.map((edge) => {
    const from = nodePositions.get(edge.from);
    const to = nodePositions.get(edge.to);
    let x1;
    let y1;
    let x2;
    let y2;
    if (vertical) {
      x1 = from.x + from.width / 2;
      x2 = to.x + to.width / 2;
      y1 = reverse ? from.y : from.y + from.height;
      y2 = reverse ? to.y + to.height : to.y;
    } else {
      y1 = from.y + from.height / 2;
      y2 = to.y + to.height / 2;
      x1 = reverse ? from.x : from.x + from.width;
      x2 = reverse ? to.x + to.width : to.x;
    }
    const edgeClass = edge.style === "-.->" ? " dashed" : edge.style === "==>" ? " strong" : "";
    const labelMarkup = edge.label
      ? `<text class="blog-diagram-edge-label" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 7}" text-anchor="middle">${escapeHtml(edge.label)}</text>`
      : "";
    return `<g><line class="blog-diagram-edge${edgeClass}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />${labelMarkup}</g>`;
  }).join("");

  const nodeMarkup = [...nodes.values()].map((node) => {
    const shape = node.shape === "decision"
      ? `<polygon points="${node.x + node.width / 2},${node.y} ${node.x + node.width},${node.y + node.height / 2} ${node.x + node.width / 2},${node.y + node.height} ${node.x},${node.y + node.height / 2}" />`
      : `<rect x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" rx="${node.shape === "rounded" ? node.height / 2 : 10}" />`;
    const centerX = node.x + node.width / 2;
    const firstLineY = node.y + node.height / 2 - ((node.lines.length - 1) * 20) / 2 + 5;
    const labelMarkup = node.lines.map((line, index) =>
      `<tspan x="${centerX}" y="${firstLineY + index * 20}">${escapeHtml(line)}</tspan>`
    ).join("");
    return `<g class="blog-diagram-node">${shape}<text text-anchor="middle">${labelMarkup}</text></g>`;
  }).join("");

  const title = accessibleTitle || "Mermaid flowchart";
  return {
    svg: `<svg class="blog-diagram-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}"><title>${escapeHtml(title)}</title><defs><marker id="${markerId}" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto" viewBox="0 0 10 8"><path d="M0 0 10 4 0 8Z" /></marker></defs>${edgeMarkup}${nodeMarkup}</svg>`
  };
}

function renderBlogBlock(block, index) {
  if (!block || typeof block !== "object" || typeof block.type !== "string") {
    return blogMediaError("Invalid blog content block.");
  }

  const caption = figureCaption(block.caption);
  if (block.type === "paragraph" || block.type === "quote") {
    if (typeof block.text !== "string") return blogMediaError("Text blocks need a text value.");
    const tag = block.type === "quote" ? "blockquote" : "p";
    return `<${tag}>${escapeHtml(block.text)}</${tag}>`;
  }

  if (block.type === "image" || block.type === "diagram") {
    const extensions = block.type === "diagram"
      ? [".svg", ".png", ".webp"]
      : [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"];
    const src = blogAssetPath(block.src, extensions);
    if (!src) return blogMediaError(`${block.type === "diagram" ? "Diagram" : "Image"} files must be supported files inside ./assets/blog-media/.`);
    if (typeof block.alt !== "string" || !block.alt.trim()) {
      return blogMediaError(`${block.type === "diagram" ? "Diagram" : "Image"} blocks need descriptive alt text.`);
    }
    return `<figure class="blog-media-figure"><img class="blog-media-image${block.type === "diagram" ? " blog-diagram-image" : ""}" src="${escapeHtml(src)}" alt="${escapeHtml(block.alt)}" loading="lazy" />${caption}</figure>`;
  }

  if (block.type === "youtube") {
    if (typeof block.videoId !== "string" || !/^[A-Za-z0-9_-]{11}$/.test(block.videoId)) {
      return blogMediaError("YouTube blocks need an 11-character video ID.");
    }
    const title = typeof block.title === "string" && block.title.trim() ? block.title.trim() : "YouTube video";
    return `<figure class="blog-media-figure"><div class="blog-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${block.videoId}" title="${escapeHtml(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>${caption}</figure>`;
  }

  if (block.type === "video") {
    const src = blogAssetPath(block.src, [".mp4"]);
    if (!src) return blogMediaError("Uploaded videos must be MP4 files inside ./assets/blog-media/.");
    return `<figure class="blog-media-figure"><video class="blog-local-video" controls preload="metadata" playsinline><source src="${escapeHtml(src)}" type="video/mp4">Your browser does not support HTML video.</video>${caption}</figure>`;
  }

  if (block.type === "mermaid") {
    const result = buildMermaidFlowchart(block.code, index, block.caption || "Mermaid flowchart");
    const source = typeof block.code === "string" ? block.code : "";
    const sourceDetails = `<details class="blog-diagram-source"><summary>Diagram source</summary><pre>${escapeHtml(source)}</pre></details>`;
    if (result.error) {
      return `<figure class="blog-media-figure"><p class="blog-content-error" role="alert">${escapeHtml(result.error)}</p>${sourceDetails}${caption}</figure>`;
    }
    return `<figure class="blog-media-figure">${result.svg}${caption}${sourceDetails}</figure>`;
  }

  return blogMediaError(`Unsupported blog content type: ${block.type}`);
}

function renderStoryBody(story) {
  if (Array.isArray(story.blocks)) {
    return story.blocks.map(renderBlogBlock).join("");
  }

  const paragraphs = Array.isArray(story.paragraphs) ? story.paragraphs : [];
  return paragraphs.map((paragraph, index) => {
    if (index === 2 && paragraphs.length > 3) {
      return `<blockquote>${escapeHtml(paragraph)}</blockquote>`;
    }
    return `<p>${escapeHtml(paragraph)}</p>`;
  }).join("");
}

function icon(name) {
  const icons = {
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4V4.8Z" /></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /><path d="M20 12H9" /></svg>'
  };
  return icons[name];
}

function cardTemplate(story) {
  const isSaved = getSaved().includes(story.slug);
  return `
    <article class="story-card">
      <a class="thumbnail ${story.className}" href="#/post/${encodeURIComponent(story.slug)}" aria-label="Read ${escapeHtml(story.title)}">
        ${story.thumbnail
          ? `<img class="story-thumbnail-image" src="${escapeHtml(story.thumbnail)}" alt="" loading="lazy" />`
          : `<div class="thumb-visual"><span>${escapeHtml(story.cover)}</span></div>`}
        <span class="read-time">${escapeHtml(story.readTime)}</span>
      </a>
      <div class="story-details">
        <div class="story-avatar" aria-hidden="true">V</div>
        <div class="story-text">
          <h3 class="story-title"><a href="#/post/${encodeURIComponent(story.slug)}">${escapeHtml(story.title)}</a></h3>
          <div class="story-meta"><span>Vishwas</span><span class="meta-dot">·</span><span>${escapeHtml(story.date)}</span><span class="meta-dot">·</span><span class="story-topic">${escapeHtml(story.topic)}</span></div>
        </div>
        <button class="bookmark-button${isSaved ? " saved" : ""}" type="button" data-save="${escapeHtml(story.slug)}" aria-label="${isSaved ? "Remove from" : "Save to"} saved stories" aria-pressed="${isSaved}">${icon("bookmark")}</button>
      </div>
    </article>`;
}

function renderTwitchStream() {
  const hostname = window.location.hostname;
  let player = `<div class="twitch-preview-fallback">
    <p>The Twitch player appears here when this site is hosted on a domain.</p>
    <a href="https://www.twitch.tv/vishwaspofficial" target="_blank" rel="noreferrer">Open the Twitch channel <span aria-hidden="true">↗</span></a>
  </div>`;
  if (hostname) {
    const embedUrl = new URL("https://player.twitch.tv/");
    embedUrl.searchParams.set("channel", "vishwaspofficial");
    embedUrl.searchParams.set("parent", hostname);
    embedUrl.searchParams.set("autoplay", "false");
    embedUrl.searchParams.set("muted", "true");
    player = `<iframe
      class="twitch-player"
      src="${escapeHtml(embedUrl.href)}"
      title="Vishwas live on Twitch"
      loading="lazy"
      allow="autoplay; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }
  return `
    <section class="twitch-section" aria-labelledby="twitch-heading">
      <div class="twitch-section-heading">
        <div>
          <p class="eyebrow">On Twitch</p>
          <h2 id="twitch-heading">The stream, when it’s live.</h2>
          <p>Twitch shows the current stream title and playback here when the channel is live.</p>
        </div>
        <a class="twitch-channel-link" href="https://www.twitch.tv/vishwaspofficial" target="_blank" rel="noreferrer">Visit channel <span aria-hidden="true">↗</span></a>
      </div>
      <div class="twitch-player-frame">${player}</div>
    </section>`;
}

function vlogCardTemplate(vlog) {
  return `
    <a class="vlog-card" href="${escapeHtml(vlog.url)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(vlog.title)} — open on YouTube">
      <div class="vlog-thumbnail ${vlog.className}">
        <span class="vlog-cover-text">${escapeHtml(vlog.cover)}</span>
        ${vlog.isSample ? '<span class="vlog-sample-label">SAMPLE</span>' : ""}
        <span class="vlog-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 10 6-10 6V6Z" /></svg></span>
      </div>
      <span class="vlog-card-title">${escapeHtml(vlog.title)}</span>
      <span class="vlog-card-meta">${vlog.isSample ? "Sample thumbnail · YouTube channel" : "Featured on YouTube"}</span>
    </a>`;
}

function projectCardTemplate(project) {
  const projectUrlAttributes = project.projectUrl.startsWith("#") ? "" : ' target="_blank" rel="noreferrer"';
  return `
    <article class="project-card">
      <div class="project-cover ${escapeHtml(project.coverClass)}" aria-hidden="true">
        <div class="project-cover-window">
          <strong>${escapeHtml(project.coverMark)}</strong>
          <span>${escapeHtml(project.coverText)}</span>
        </div>
        <span class="project-cover-category">${escapeHtml(project.category)}</span>
      </div>
      <div class="project-card-content">
        <div class="project-card-meta">
          <span>${escapeHtml(project.category)}</span>
          <span class="project-status">${escapeHtml(project.status)}</span>
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-tools">${project.tools.map((tool) => `<span>${escapeHtml(tool)}</span>`).join("")}</div>
        <div class="project-card-links">
          <a href="${escapeHtml(project.projectUrl)}"${projectUrlAttributes}>Visit project <span aria-hidden="true">${projectUrlAttributes ? "↗" : "→"}</span></a>
          <a href="${escapeHtml(project.repositoryUrl)}" target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`;
}

function renderRecentProjects() {
  return `
    <section class="recent-projects" aria-labelledby="recent-projects-heading">
      <div class="projects-section-header">
        <div>
          <p class="eyebrow">What I’m working on</p>
          <h2 id="recent-projects-heading">Recent projects</h2>
        </div>
        <a href="#/projects">See all projects <span aria-hidden="true">→</span></a>
      </div>
      <div class="project-grid project-grid--recent">
        ${projects.slice(0, 3).map(projectCardTemplate).join("")}
      </div>
    </section>`;
}

function bannerSlideTemplate(banner, index) {
  return `
    <article class="banner-slide" aria-hidden="${index !== 0}">
      <img src="${escapeHtml(banner.image)}" alt="${escapeHtml(banner.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
      <div class="banner-shade"></div>
      <div class="banner-copy">
        <p class="eyebrow">${escapeHtml(banner.eyebrow || "Field Notes · Vishwas")}</p>
        <h1>${escapeHtml(banner.title)}</h1>
        <p>${escapeHtml(banner.caption)}</p>
        ${banner.ctaLabel && banner.ctaHref ? `<a class="banner-cta" href="${escapeHtml(banner.ctaHref)}">${escapeHtml(banner.ctaLabel)} <span aria-hidden="true">→</span></a>` : ""}
      </div>
    </article>`;
}

function showBanner(index) {
  const carousel = document.querySelector("#banner-carousel");
  if (!carousel) return;
  const slides = carousel.querySelectorAll(".banner-slide");
  if (!slides.length) {
    carousel.remove();
    return;
  }
  activeBanner = (index + slides.length) % slides.length;
  carousel.querySelector("#banner-track").style.transform = `translateX(-${activeBanner * 100}%)`;
  slides.forEach((slide, slideIndex) => {
    slide.setAttribute("aria-hidden", String(slideIndex !== activeBanner));
  });
  carousel.querySelectorAll("[data-banner-index]").forEach((button, buttonIndex) => {
    const isActive = buttonIndex === activeBanner;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "true" : "false");
  });
  const count = carousel.querySelector("#banner-count");
  if (count) {
    count.textContent = `${String(activeBanner + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }
}

function setupBannerCarousel() {
  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = null;
  const carousel = document.querySelector("#banner-carousel");
  if (!carousel) return;
  const slides = carousel.querySelectorAll(".banner-slide");
  activeBanner = 0;
  showBanner(activeBanner);
  if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  bannerTimer = setInterval(() => {
    if (!carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
      showBanner(activeBanner + 1);
    }
  }, 6500);
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showBanner(activeBanner - 1);
    if (event.key === "ArrowRight") showBanner(activeBanner + 1);
  });
  let touchStartX = null;
  carousel.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  carousel.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) showBanner(activeBanner + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });
}

function updateVlogControls() {
  const track = document.querySelector("#vlog-track");
  if (!track) return;
  const previous = document.querySelector('[data-vlog-direction="previous"]');
  const next = document.querySelector('[data-vlog-direction="next"]');
  previous.disabled = track.scrollLeft <= 1;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}

function renderHome({ savedOnly = false } = {}) {
  const saved = new Set(getSaved());
  const matching = stories.filter((story) => {
    const categoryMatches = savedOnly || activeCategory === "All stories" || story.topic === activeCategory;
    const savedMatches = !savedOnly || saved.has(story.slug);
    return categoryMatches && savedMatches && storyMatches(story, query);
  });
  const pageCount = Math.max(1, Math.ceil(matching.length / STORIES_PER_PAGE));
  currentStoryPage = Math.min(currentStoryPage, pageCount);
  const pageStories = matching.slice(
    (currentStoryPage - 1) * STORIES_PER_PAGE,
    currentStoryPage * STORIES_PER_PAGE
  );
  const heading = savedOnly ? "Saved stories" : query ? `Search results` : "Latest stories";
  const emptyTitle = savedOnly ? "Nothing saved yet" : query ? "No stories found" : "No stories here yet";
  const emptyCopy = savedOnly
    ? "Tap the bookmark on any story and it’ll be waiting here."
    : query ? "Try a different search or pick another topic." : "Check back soon for something new.";

  view.innerHTML = `
    <div class="page-wrap">
      ${savedOnly ? "" : `<section class="banner-carousel" id="banner-carousel" aria-label="Featured banners">
        <div class="banner-viewport">
          <div class="banner-track" id="banner-track">
            ${window.fieldNotesBanners.map(bannerSlideTemplate).join("")}
          </div>
        </div>
        ${window.fieldNotesBanners.length > 1 ? `<div class="banner-controls">
          <div class="banner-pagination" aria-label="Choose a banner">
            ${window.fieldNotesBanners.map((banner, index) => `<button class="banner-dot${index === 0 ? " active" : ""}" type="button" data-banner-index="${index}" aria-label="Show banner ${index + 1}" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("")}
          </div>
          <span class="banner-count" id="banner-count"></span>
          <button class="banner-arrow" type="button" data-banner-direction="previous" aria-label="Previous banner">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button class="banner-arrow" type="button" data-banner-direction="next" aria-label="Next banner">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>` : ""}
      </section>
      ${renderRecentProjects()}
      ${renderTwitchStream()}
      <section class="vlog-section" aria-labelledby="vlog-heading">
        <div class="vlog-section-header">
          <div>
            <p class="eyebrow">From my YouTube channel</p>
            <h2 id="vlog-heading">Recent vlogs</h2>
          </div>
          <div class="vlog-controls" aria-label="Vlog carousel controls">
            <button class="vlog-arrow" type="button" data-vlog-direction="previous" aria-label="Previous vlogs" disabled>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button class="vlog-arrow" type="button" data-vlog-direction="next" aria-label="Next vlogs">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
        <div class="vlog-track" id="vlog-track" tabindex="0" aria-label="Recent vlog thumbnails">
          ${recentVlogs.slice(0, 10).map(vlogCardTemplate).join("")}
        </div>
        <p class="vlog-note">Sample thumbnails for preview — add your published video titles and links in <code>app.js</code>.</p>
      </section>
      <div class="category-row" aria-label="Filter stories by topic">
        ${categories.map((category) => `<button class="category-chip${activeCategory === category ? " active" : ""}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${activeCategory === category}">${escapeHtml(category)}</button>`).join("")}
      </div>`}
      <div class="section-heading">
        <h2 id="story-list-heading">${heading}</h2>
        <p>${matching.length} ${matching.length === 1 ? "story" : "stories"} to settle into</p>
      </div>
      <div class="story-grid">
        ${matching.length ? pageStories.map(cardTemplate).join("") : `<div class="empty-state"><strong>${emptyTitle}</strong><p>${emptyCopy}</p></div>`}
      </div>
      ${pageCount > 1 ? `<nav class="story-pagination" aria-label="Story pagination">
        <button class="story-page-button" type="button" data-story-page="${currentStoryPage - 1}" ${currentStoryPage === 1 ? "disabled" : ""}>Previous</button>
        <span aria-live="polite">Page ${currentStoryPage} of ${pageCount}</span>
        <button class="story-page-button" type="button" data-story-page="${currentStoryPage + 1}" ${currentStoryPage === pageCount ? "disabled" : ""}>Next</button>
      </nav>` : ""}
    </div>`;
  setActiveNav(savedOnly ? "saved" : "home");
  setupBannerCarousel();
  const vlogTrack = document.querySelector("#vlog-track");
  if (vlogTrack) {
    vlogTrack.addEventListener("scroll", updateVlogControls, { passive: true });
    updateVlogControls();
  }
}

function getCachedArticleContent(slug) {
  const content = window.fieldNotesArticles[slug];
  if (!content) return null;

  articleContentCache.delete(slug);
  articleContentCache.set(slug, content);
  while (articleContentCache.size > ARTICLE_CONTENT_CACHE_LIMIT) {
    const oldestSlug = articleContentCache.keys().next().value;
    articleContentCache.delete(oldestSlug);
    delete window.fieldNotesArticles[oldestSlug];
  }
  return content;
}

function loadArticleContent(story) {
  const cachedContent = getCachedArticleContent(story.slug);
  if (cachedContent) return Promise.resolve(cachedContent);

  const pendingRequest = articleContentRequests.get(story.slug);
  if (pendingRequest) return pendingRequest;

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(story.slug)) {
    return Promise.reject(new Error("This story has an invalid URL slug."));
  }

  const request = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `./blogs/articles/${encodeURIComponent(story.slug)}.js`;
    script.async = true;
    script.onload = () => {
      script.remove();
      const content = window.fieldNotesArticles[story.slug];
      if (!content || (!Array.isArray(content.paragraphs) && !Array.isArray(content.blocks))) {
        reject(new Error("The article file did not provide paragraphs or content blocks."));
        return;
      }
      getCachedArticleContent(story.slug);
      resolve(content);
    };
    script.onerror = () => {
      script.remove();
      reject(new Error(`Could not load blogs/articles/${story.slug}.js.`));
    };
    document.head.appendChild(script);
  }).finally(() => {
    articleContentRequests.delete(story.slug);
  });

  articleContentRequests.set(story.slug, request);
  return request;
}

function renderArticle(slug) {
  const storyMetadata = stories.find((item) => item.slug === slug);
  if (!storyMetadata) {
    view.innerHTML = `<div class="page-wrap"><div class="empty-state"><strong>That story isn’t here</strong><p>It may have moved, or the link might be out of date.</p><a class="back-link" href="#/home">${icon("back")} Back to all stories</a></div></div>`;
    setActiveNav("");
    return;
  }
  const content = getCachedArticleContent(slug);
  if (!content) {
    view.innerHTML = `<div class="page-wrap"><div class="empty-state" role="status" aria-live="polite"><strong>Loading story…</strong><p>The article is being loaded.</p></div></div>`;
    setActiveNav("");
    loadArticleContent(storyMetadata).then(() => {
      const [route, currentSlug] = decodeURIComponent(location.hash.slice(2)).split("/");
      if (route === "post" && currentSlug === slug) renderArticle(slug);
    }).catch((error) => {
      const [route, currentSlug] = decodeURIComponent(location.hash.slice(2)).split("/");
      if (route !== "post" || currentSlug !== slug) return;
      const message = error instanceof Error ? error.message : "The article could not be loaded.";
      view.innerHTML = `<div class="page-wrap"><div class="empty-state" role="alert"><strong>Couldn’t load this story</strong><p>${escapeHtml(message)}</p><a class="back-link" href="#/home">${icon("back")} Back to all stories</a></div></div>`;
    });
    return;
  }
  const story = {
    ...storyMetadata,
    paragraphs: content.paragraphs,
    blocks: content.blocks,
  };
  const isSaved = getSaved().includes(story.slug);
  const vote = getVote(story.slug);
  view.innerHTML = `
    <article class="article-wrap">
      <a class="back-link" href="#/home">${icon("back")} All stories</a>
      <header class="article-hero ${story.className}">
        ${story.thumbnail ? `<img class="article-cover" src="${escapeHtml(story.thumbnail)}" alt="" />` : ""}
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(story.topic)} <span class="meta-dot">·</span> ${escapeHtml(story.readTime)}</p>
          <h1>${escapeHtml(story.title)}</h1>
          <p class="hero-description">${escapeHtml(story.excerpt)}</p>
          <div class="article-byline"><span class="avatar">V</span><p><strong>Vishwas</strong><br />${escapeHtml(story.date)}</p></div>
        </div>
      </header>
      <div class="article-actions">
        <button class="article-action${isSaved ? " saved" : ""}" type="button" data-save="${escapeHtml(story.slug)}" aria-pressed="${isSaved}">${icon("bookmark")} ${isSaved ? "Saved" : "Save story"}</button>
        <button class="article-action" type="button" data-share="${escapeHtml(story.slug)}">${icon("share")} Share</button>
      </div>
      <div class="article-voting" aria-label="Story feedback">
        <button class="article-action vote-action vote-like" type="button" data-vote="like" data-story="${escapeHtml(story.slug)}" aria-pressed="${vote === "like"}">
          Like <span class="vote-count">${vote === "like" ? "1" : "0"}</span>
        </button>
        <button class="article-action vote-action vote-dislike" type="button" data-vote="dislike" data-story="${escapeHtml(story.slug)}" aria-pressed="${vote === "dislike"}">
          Dislike <span class="vote-count">${vote === "dislike" ? "1" : "0"}</span>
        </button>
        <p class="article-voting-note" id="vote-status" aria-live="polite">Your vote and counts are saved in this browser only; they aren’t shared with other readers.</p>
      </div>
      <div class="article-body">
        ${renderStoryBody(story)}
        <div class="article-end">
          <p>Thanks for spending a little time here.</p>
          <a href="#/support">If you enjoyed this, you can support the blog →</a>
        </div>
      </div>
    </article>`;
  setActiveNav("");
}

function renderHire() {
  view.innerHTML = `
    <div class="hire-wrap">
      <section class="hire-banner">
        <div class="hire-banner-copy">
          <p class="eyebrow">Work with me</p>
          <h1>Let’s build<br /><span>something good.</span></h1>
          <p>I’m open to projects in mechatronics, electronics, and software, as well as ideas outside those fields. If something is new to me, I’ll learn what’s needed and work through it with you.</p>
          <div class="hire-actions">
            <a class="hire-primary" href="https://www.instagram.com/vishwaspofficial/" target="_blank" rel="noreferrer">Message me on Instagram <span aria-hidden="true">↗</span></a>
            <a class="hire-secondary" href="#/projects">View my projects <span aria-hidden="true">→</span></a>
            <a class="hire-secondary" href="#/socials">See all social links <span aria-hidden="true">→</span></a>
            <a class="hire-secondary" href="https://github.com/vishwaspofficial" target="_blank" rel="noreferrer">View my GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="hire-banner-note">
          <span class="hire-note-mark" aria-hidden="true">V.</span>
          <p>Have an idea in mind?</p>
          <span>Tell me what you’re making, what you need, and where you’d like to take it.</span>
        </div>
      </section>
      <section class="hire-services" aria-labelledby="hire-services-heading">
        <div class="hire-section-heading">
          <p class="eyebrow">Ways we could work together</p>
          <h2 id="hire-services-heading">Projects I’d love to help with</h2>
        </div>
        <div class="hire-service-grid">
          <article class="hire-service-card">
            <span class="hire-service-number">01</span>
            <h3>Mechatronics</h3>
            <p>Connected mechanical, electrical, and software projects—from prototypes to practical systems.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">02</span>
            <h3>Electronics</h3>
            <p>Circuit ideas, embedded devices, and hands-on hardware projects.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">03</span>
            <h3>Software</h3>
            <p>Websites, apps, automation, and software that makes an idea useful.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">04</span>
            <h3>Websites &amp; blogs</h3>
            <p>A clear, welcoming home for your work, stories, portfolio, or community.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">05</span>
            <h3>Frontend experiences</h3>
            <p>Responsive pages with thoughtful interactions and a polished feel.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">06</span>
            <h3>Writing &amp; ideas</h3>
            <p>Shape project notes and technical ideas into useful, readable content.</p>
          </article>
        </div>
        <p class="hire-open-note"><strong>Have another kind of project?</strong> I’m open to learning new things and figuring out how to make it work together.</p>
      </section>
      <section class="hire-brief">
        <div>
          <p class="eyebrow">A good first message</p>
          <h2>Tell me a little about it.</h2>
        </div>
        <p>Share what you’re building, the kind of help you need, and your timeline. You can message me on Instagram or find another social link.</p>
        <a href="https://www.instagram.com/vishwaspofficial/" target="_blank" rel="noreferrer" aria-label="Connect with Vishwas on Instagram">Connect on Instagram <span aria-hidden="true">↗</span></a>
      </section>
    </div>`;
  setActiveNav("hire");
}

function renderProjects() {
  view.innerHTML = `
    <div class="projects-page">
      <section class="projects-banner">
        <p class="eyebrow">Projects &amp; work</p>
        <h1>Things I’m building.</h1>
        <p>A collection of projects I’m working on and ideas I’m learning through. This page will grow as I take on new work.</p>
      </section>
      <div class="projects-page-heading">
        <h2>Selected projects</h2>
        <p>${projects.length} ${projects.length === 1 ? "project" : "projects"}</p>
      </div>
      <div class="project-grid">
        ${projects.length ? projects.map(projectCardTemplate).join("") : `<div class="empty-state"><strong>Projects are on the way</strong><p>Check back soon for new work.</p></div>`}
      </div>
      <section class="projects-contact">
        <div>
          <p class="eyebrow">Have an idea?</p>
          <h2>Let’s make something together.</h2>
        </div>
        <a href="#/hire">Work with me <span aria-hidden="true">→</span></a>
      </section>
    </div>`;
  setActiveNav("projects");
}

function usefulLinkCardTemplate(resource) {
  return `
    <article class="useful-link-card">
      <div class="useful-link-card-top">
        <span class="useful-link-mark" aria-hidden="true">↗</span>
        <p class="eyebrow">${escapeHtml(resource.category)}</p>
        ${resource.isSample ? '<span class="useful-link-sample">SAMPLE</span>' : ""}
      </div>
      <h2><a href="${escapeHtml(resource.url)}" target="_blank" rel="noreferrer">${escapeHtml(resource.title)}</a></h2>
      <p class="useful-link-description">${escapeHtml(resource.description)}</p>
      <a class="useful-link-visit" href="${escapeHtml(resource.url)}" target="_blank" rel="noreferrer">Visit resource <span aria-hidden="true">↗</span></a>
    </article>`;
}

function renderUsefulLinks() {
  view.innerHTML = `
    <div class="useful-links-page">
      <section class="useful-links-banner">
        <p class="eyebrow">A small collection of good finds</p>
        <h1>Useful links.</h1>
        <p>Websites, tools, and ideas I’ve found useful and want to share. I’ll keep adding to this collection over time.</p>
      </section>
      <p class="useful-links-note">The starter entries are marked SAMPLE. Replace them with links you’ve found and want to recommend in <code>blogs/useful-links.js</code>.</p>
      <div class="useful-links-grid">
        ${usefulLinks.length ? usefulLinks.map(usefulLinkCardTemplate).join("") : `<div class="empty-state"><strong>No links shared yet</strong><p>Add a useful resource to <code>blogs/useful-links.js</code> to feature it here.</p></div>`}
      </div>
    </div>`;
  setActiveNav("useful-links");
}

function renderSupport() {
  view.innerHTML = `
    <div class="support-wrap">
      <section class="support-banner">
        <p class="eyebrow">A small independent blog</p>
        <h1>Good things grow<br />with <span>a little help.</span></h1>
        <p>This site is a personal project, made and kept going in my own time. If something you read here was useful, you can help me keep making more.</p>
      </section>
      <div class="support-content">
        <section class="support-note">
          <h2>Thank you for being here.</h2>
          <p>Reading, sharing a post, or sending a kind note already means a lot. If you’d also like to contribute, you can scan the QR code on this page once I’ve added my payment details.</p>
          <p>There’s no pressure and no subscription. Your support simply helps with the little costs of keeping a personal corner of the internet online.</p>
          <p class="signoff">Thanks for making this feel a little less like shouting into the void. — Vishwas</p>
        </section>
        <section class="qr-card">
          <h2>Leave a little support</h2>
          <p>Scan with your payment app</p>
          <div class="qr-placeholder" role="img" aria-label="QR placeholder — replace with your donation QR code">
            <svg viewBox="0 0 156 156" aria-hidden="true">
              <rect width="156" height="156" rx="8" fill="#f2eee9"/>
              <g fill="#282421">
                <path d="M8 8h42v42H8zm8 8v26h26V16zm5 5h16v16H21zM106 8h42v42h-42zm8 8v26h26V16zm5 5h16v16h-16zM8 106h42v42H8zm8 8v26h26v-26zm5 5h16v16H21z"/>
                <path d="M63 8h8v8h-8zm16 0h8v16h-8zm16 8h8v8h-8zM63 32h16v8H63zm24 8h8v16h-8zm-24 8h8v16h-8zm16 8h8v8h-8zm19 0h8v16h-8zM63 72h8v8h-8zm16 0h24v8H79zm32-8h8v16h-8zm16 0h8v16h-8zm16 8h8v8h-8zM63 88h16v8H63zm24 0h8v16h-8zm16 0h8v8h-8zm16 0h8v16h-8zm16 8h16v8h-16zM63 104h8v16h-8zm16 8h16v8H79zm24-8h8v16h-8zm16 16h8v8h-8zm16-8h8v16h-8zm-56 16h8v16h-8zm16-8h8v8h-8zm16 16h8v8h-8zm16-8h8v16h-8zm24 8h8v8h-8z"/>
              </g>
              <rect x="51" y="58" width="54" height="40" rx="8" fill="#f2eee9" stroke="#ded5cc"/>
              <text x="78" y="74" text-anchor="middle" fill="#786f68" font-size="7" font-family="Arial,sans-serif" font-weight="700" letter-spacing="1">YOUR QR</text>
              <text x="78" y="86" text-anchor="middle" fill="#786f68" font-size="6" font-family="Arial,sans-serif">GOES HERE</text>
            </svg>
          </div>
          <p class="qr-caption">Preview placeholder — this is not a real payment QR.</p>
        </section>
      </div>
      <p class="support-contact">Want to say hello instead? <a href="https://github.com/vishwaspofficial/website" target="_blank" rel="noreferrer">Find me on GitHub</a>.</p>
    </div>`;
  setActiveNav("support");
}

function socialIcon(key) {
  const icons = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.2a4.8 4.8 0 0 0-.1-3.5s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C5.3 1.3 4.1 1.7 4.1 1.7A4.8 4.8 0 0 0 4 5.2a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22" /></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7.2a2.8 2.8 0 0 0-2-2C17.3 4.7 12 4.7 12 4.7s-5.3 0-7 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2.5 12 29 29 0 0 0 3 16.8a2.8 2.8 0 0 0 2 2c1.7.5 7 .5 7 .5s5.3 0 7-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .5-4.8 29 29 0 0 0-.5-4.8Z" /><path d="m10 15 5-3-5-3v6Z" /></svg>',
    twitch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h18v12l-5 5h-4l-3 3v-3H5V6l-1  -3Z" /><path d="M9 8v5m6-5v5" /></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4 20 20M20 4 4 20" /></svg>',
    threads: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-5.1 0-8.4-3.6-8.4-9s3.3-9 8.4-9 8.4 3.5 8.4 8.6c0 4.4-2.1 7.2-5.5 7.2-2.2 0-3.5-1.1-3.5-2.8 0-1.8 1.5-2.8 3.5-2.8 1.8 0 3.8.8 5.4 2" /><path d="M7.5 9.5c2.6-1.4 7.8-1.3 9.6.8" /></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6m-8 0V9" /></svg>',
    discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6.5a14 14 0 0 1 10 0l2 11a14 14 0 0 1-4 2l-1-1.5m-4 0L9 19.5a14 14 0 0 1-4-2l2-11Z" /><path d="M9 13h.01M15 13h.01" /></svg>'
  };
  return icons[key];
}

function socialShortcutsMarkup(profiles) {
  return profiles.map((profile) => {
    const href = profile.url || "#/socials";
    const label = profile.url ? profile.name : "Discord username on the social links page";
    const externalAttributes = profile.url ? ' target="_blank" rel="noreferrer"' : "";
    return `<a class="social-shortcut social-shortcut--${escapeHtml(profile.key)}" href="${escapeHtml(href)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${externalAttributes}>${socialIcon(profile.key)}</a>`;
  }).join("");
}

function renderSocialShortcuts() {
  const navbar = document.querySelector("#navbar-socials");
  const footer = document.querySelector("#footer-socials");
  const navbarProfiles = socialProfiles.filter((profile) => ["github", "instagram", "youtube"].includes(profile.key));
  if (navbar) navbar.innerHTML = socialShortcutsMarkup(navbarProfiles);
  if (footer) footer.innerHTML = socialShortcutsMarkup(socialProfiles);
}

function renderSocials() {
  view.innerHTML = `
    <div class="socials-wrap">
      <section class="socials-banner">
        <p class="eyebrow">Around the internet</p>
        <h1>Come say <span>hello.</span></h1>
        <p>Find me, follow along, or drop a message. Here are all the places I post, build, and hang out online.</p>
      </section>
      <div class="socials-heading">
        <h2>Find me online</h2>
        <p>Choose your favorite corner of the internet.</p>
      </div>
      <div class="social-grid">
        ${socialProfiles.map((profile) => `
          <article class="social-card social-card--${profile.key}">
            <div class="social-card-top">
              <span class="social-icon">${socialIcon(profile.key)}</span>
              <div><h3>${escapeHtml(profile.name)}</h3><p>${escapeHtml(profile.handle)}</p></div>
            </div>
            ${profile.url
              ? `<a class="social-visit" href="${escapeHtml(profile.url)}" target="_blank" rel="noreferrer">Visit ${escapeHtml(profile.name)} <span aria-hidden="true">↗</span></a>`
              : `<button class="social-visit social-copy" type="button" data-copy="${escapeHtml(profile.handle)}">Copy username</button>`}
          </article>`).join("")}
      </div>
      <p class="social-copy-status" id="social-copy-status" role="status" aria-live="polite"></p>
    </div>`;
  setActiveNav("socials");
}

function setActiveNav(active) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.dataset.nav === active;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderRoute() {
  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = null;
  const [route, slug] = decodeURIComponent(location.hash.slice(2)).split("/");
  if (route === "post" && slug) renderArticle(slug);
  else if (route === "projects") renderProjects();
  else if (route === "useful-links") renderUsefulLinks();
  else if (route === "hire") renderHire();
  else if (route === "socials") renderSocials();
  else if (route === "support") renderSupport();
  else if (route === "saved") renderHome({ savedOnly: true });
  else renderHome();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", async (event) => {
  const bannerControl = event.target.closest("[data-banner-direction]");
  if (bannerControl) {
    showBanner(activeBanner + (bannerControl.dataset.bannerDirection === "next" ? 1 : -1));
    return;
  }

  const bannerDot = event.target.closest("[data-banner-index]");
  if (bannerDot) {
    showBanner(Number(bannerDot.dataset.bannerIndex));
    return;
  }

  const vlogControl = event.target.closest("[data-vlog-direction]");
  if (vlogControl) {
    const track = document.querySelector("#vlog-track");
    if (track) {
      track.scrollBy({
        left: track.clientWidth * (vlogControl.dataset.vlogDirection === "next" ? 0.8 : -0.8),
        behavior: "smooth"
      });
    }
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    currentStoryPage = 1;
    renderHome();
    return;
  }

  const storyPageButton = event.target.closest("[data-story-page]");
  if (storyPageButton) {
    currentStoryPage = Number(storyPageButton.dataset.storyPage);
    const route = location.hash.slice(2).split("/")[0];
    renderHome({ savedOnly: route === "saved" });
    document.querySelector("#story-list-heading")?.scrollIntoView({ block: "start", behavior: "smooth" });
    return;
  }

  const voteButton = event.target.closest("[data-vote]");
  if (voteButton) {
    const vote = voteButton.dataset.vote;
    const slug = voteButton.dataset.story;
    if ((vote !== "like" && vote !== "dislike") || !stories.some((story) => story.slug === slug)) return;
    const nextVote = getVote(slug) === vote ? null : vote;
    if (setVote(slug, nextVote)) {
      renderArticle(slug);
    } else {
      const status = document.querySelector("#vote-status");
      if (status) status.textContent = "This browser couldn’t save your vote. Check that local storage is available and try again.";
    }
    return;
  }

  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const slug = saveButton.dataset.save;
    const shouldSave = !getSaved().includes(slug);
    setSaved(slug, shouldSave);
    renderRoute();
    return;
  }

  const shareButton = event.target.closest("[data-share]");
  if (shareButton) {
    const story = stories.find((item) => item.slug === shareButton.dataset.share);
    if (navigator.share) {
      try {
        await navigator.share({ title: story.title, text: story.excerpt, url: location.href });
      } catch (error) {
        if (error.name !== "AbortError") console.warn("Could not share this story.", error);
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(location.href);
        shareButton.textContent = "Link copied";
      } catch (error) {
        console.warn("Could not copy the story link.", error);
        shareButton.textContent = "Copy unavailable";
      }
    } else {
      shareButton.textContent = "Copy unavailable";
    }
  }

  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) {
    const handle = copyButton.dataset.copy;
    const status = document.querySelector("#social-copy-status");
    if (!navigator.clipboard?.writeText) {
      status.textContent = `Clipboard access isn’t available. Discord username: ${handle}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(handle);
      status.textContent = "Discord username copied.";
    } catch (error) {
      console.warn("Could not copy the Discord username.", error);
      status.textContent = `Could not copy. Discord username: ${handle}`;
    }
  }
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  query = searchInput.value.trim();
  activeCategory = "All stories";
  currentStoryPage = 1;
  if (location.hash !== "#/home") location.hash = "/home";
  else renderHome();
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  currentStoryPage = 1;
  const route = location.hash.slice(2).split("/")[0];
  if (!route || route === "home") renderHome();
  else if (route === "saved") renderHome({ savedOnly: true });
});

menuToggle.addEventListener("click", () => {
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  appLayout.classList.toggle("collapsed", isExpanded);
  if (isMobile) sidebar.setAttribute("aria-hidden", String(isExpanded));
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
});

window.addEventListener("hashchange", renderRoute);
window.addEventListener("storage", (event) => {
  if (event.key === "fieldnotes-saved") renderRoute();
});

renderSocialShortcuts();
if (!location.hash) location.replace("#/home");
else renderRoute();
