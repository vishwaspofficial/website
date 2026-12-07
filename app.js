const stories = [
  {
    slug: "small-steps-big-projects",
    title: "Small steps, surprisingly big projects",
    topic: "Build logs",
    date: "Dec 5, 2026",
    readTime: "4 min read",
    className: "thumb-1",
    cover: "start small",
    thumbnail: "./assets/blog-thumbnails/sample-cover.svg",
    excerpt: "A reminder that the best way to start a big idea is to make the first version almost laughably small.",
    paragraphs: [
      "Big projects have a way of becoming intimidating before they even begin. We picture the finished thing, every feature polished and every edge case handled, and then wonder why opening a blank file feels so hard.",
      "Lately I’ve been trying a different approach: make the first step so small that it feels impossible to say no. Not “build a blog,” but “make one card render.” Not “learn a framework,” but “make one button do something useful.”",
      "Small steps aren’t a compromise on ambition. They’re how you get close enough to an idea to find out what it really needs.",
      "The first version can be a little awkward. That’s not a problem to solve before starting; it’s what starting looks like."
    ]
  },
  {
    slug: "my-desk-setup-on-a-budget",
    title: "A calm desk setup without the big budget",
    topic: "Everyday",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    className: "thumb-2",
    cover: "make space",
    excerpt: "A few thoughtful changes made my everyday workspace feel better without turning it into a shopping project.",
    paragraphs: [
      "I used to think a better workspace meant buying more things. A new light, a different stand, another organiser. Somehow my desk kept getting fuller while feeling no easier to work at.",
      "The change that helped most cost nothing: I cleared the things I wasn’t using every day. Then I moved the lamp so the light came from the side, and gave the notebook a permanent spot next to the keyboard.",
      "A comfortable setup is less about having the perfect gear and more about making the useful things easy to reach. Start with what’s already around you.",
      "If a workspace feels distracting, try removing one thing before adding another."
    ]
  },
  {
    slug: "learning-to-build-in-public",
    title: "Learning out loud: the good, the messy, the useful",
    topic: "Ideas",
    date: "Nov 21, 2026",
    readTime: "6 min read",
    className: "thumb-3",
    cover: "learn openly",
    excerpt: "Writing down what I’m learning has become one of the most practical tools in my toolkit.",
    paragraphs: [
      "There’s a strange pressure to only share work when it’s finished. The trouble is that the finished version hides all the interesting decisions, wrong turns, and tiny discoveries that made it possible.",
      "Keeping notes as I go has helped me notice patterns. When I explain a problem in plain words, I often spot the part I was avoiding. And when I come back weeks later, the notes save me from repeating the same investigation.",
      "Sharing those notes is a small next step. It doesn’t have to be a grand tutorial. A useful observation, a question, or a short build log is already enough to help someone else feel less stuck.",
      "I’m learning to treat unfinished thoughts as material, not as something to hide."
    ]
  },
  {
    slug: "a-little-corner-of-the-web",
    title: "Making a little corner of the web feel like mine",
    topic: "Build logs",
    date: "Nov 14, 2026",
    readTime: "4 min read",
    className: "thumb-4",
    cover: "own your space",
    excerpt: "Why I wanted a simple home for things I make, things I learn, and the ideas that don’t fit anywhere else.",
    paragraphs: [
      "Most of the things I make end up scattered: a note in one app, a link in another, a project tucked away in a repository. I wanted one small place that could connect them.",
      "This site is that place. It doesn’t need to be a platform or a personal brand machine. It can just be a shelf for useful notes, experiments, and the occasional thought I want to remember.",
      "A personal website is also a nice excuse to practice the basics: choosing what matters, making a page feel clear, and keeping the technology simple enough that it stays fun.",
      "I’m going to let this space grow at its own pace."
    ]
  },
  {
    slug: "the-case-for-a-digital-garden",
    title: "A digital garden grows one note at a time",
    topic: "Ideas",
    date: "Nov 7, 2026",
    readTime: "5 min read",
    className: "thumb-5",
    cover: "let it grow",
    excerpt: "Notes don’t need to be perfect or finished to be worth keeping around.",
    paragraphs: [
      "A garden isn’t arranged like a museum. Some things are new, others need attention, and a few are ready to share. I like thinking about personal notes that way.",
      "A rough note can be useful before it becomes an article. It captures the question while it’s fresh, and gives future-you a place to continue from. There’s less pressure to turn every thought into a finished essay.",
      "Over time, notes connect. A small observation from one project suddenly makes sense in another. That’s the part I find exciting: ideas getting a chance to meet each other.",
      "So I’m trying to write down more unfinished things, and worry less about whether they’re ready."
    ]
  },
  {
    slug: "what-i-learned-from-a-week-of-walking",
    title: "What a week of slow walks taught me about ideas",
    topic: "Everyday",
    date: "Oct 31, 2026",
    readTime: "3 min read",
    className: "thumb-6",
    cover: "take a pause",
    excerpt: "Sometimes the most productive thing you can do for a stubborn problem is take it outside.",
    paragraphs: [
      "I started taking a short walk when I got stuck on a problem. No podcast, no checklist, no pressure to come back with a breakthrough. Just a little time away from the screen.",
      "The surprising part wasn’t that every problem solved itself. Most didn’t. It was that I came back more willing to try a different path instead of repeating the same frustrated loop.",
      "A change of scenery gives your attention somewhere else to land. Sometimes that’s all a tangled thought needs before it starts to untangle.",
      "I’m keeping the walks. The breakthroughs are a nice bonus."
    ]
  },
  {
    slug: "make-the-first-version-ugly",
    title: "Permission to make the first version a little ugly",
    topic: "Build logs",
    date: "Oct 24, 2026",
    readTime: "4 min read",
    className: "thumb-7",
    cover: "version one",
    excerpt: "A rough first draft isn’t a failure of taste. It’s a way to discover what the idea is asking for.",
    paragraphs: [
      "I can spend a lot of time choosing colours for a page that doesn’t exist yet. It feels like progress because I’m making decisions, but I’m really just postponing the more useful question: does this idea work?",
      "A rough version answers that question sooner. It makes the gaps visible, gives me something real to react to, and turns vague opinions into specific changes.",
      "The trick is to make “rough” mean intentionally simple, not careless. Get the important interaction working, keep the content readable, and save the tiny refinements for when they have somewhere to land.",
      "Version one is allowed to be a little ugly. It just has to exist."
    ]
  },
  {
    slug: "keeping-the-internet-human",
    title: "A tiny case for keeping the internet human",
    topic: "Ideas",
    date: "Oct 17, 2026",
    readTime: "5 min read",
    className: "thumb-8",
    cover: "stay curious",
    excerpt: "The best online spaces still feel like someone made them for another person, not for a dashboard.",
    paragraphs: [
      "The internet can feel very polished and very empty at the same time. Everything is optimised, every page is trying to keep you there, and it’s easy to forget that a person made the thing you’re looking at.",
      "I keep coming back to small personal sites because they feel different. They have quirks. They tell you what someone cares about without trying to turn every visit into a funnel.",
      "That doesn’t mean a site needs to be handmade from scratch to feel personal. It means making choices with the reader in mind: clear words, calm pages, and something genuinely useful to offer.",
      "That’s the kind of internet I want to help make a little more of."
    ]
  },
  {
    slug: "notes-from-a-fresh-start",
    title: "Notes from starting over, without starting from zero",
    topic: "Everyday",
    date: "Oct 10, 2026",
    readTime: "4 min read",
    className: "thumb-9",
    cover: "begin again",
    excerpt: "A fresh start doesn’t erase what you’ve learned. It gives you a chance to use it differently.",
    paragraphs: [
      "Starting over sounds dramatic, like everything before it has to be thrown away. In practice, a fresh start is usually quieter: a new folder, a simpler plan, and a better understanding of what didn’t work last time.",
      "The useful part is what you bring with you. You already know which details matter, what you can safely postpone, and what you’d change if you had another go.",
      "I’m trying to see restarts as edits rather than erasures. Keep the lessons, leave the clutter, and make the next step a little clearer.",
      "That feels like a much kinder way to begin."
    ]
  },
  {
    slug: "small-habits-for-new-ideas",
    title: "The small habit that keeps new ideas moving",
    topic: "Ideas",
    date: "Oct 3, 2026",
    readTime: "4 min read",
    className: "thumb-1",
    cover: "keep going",
    excerpt: "A quick note on making room for the ideas you want to come back to.",
    paragraphs: [
      "I used to trust myself to remember every good idea. That worked right up until the next busy day, when the thought had disappeared and I couldn’t quite remember what made it feel exciting.",
      "Now I keep a tiny running note. One sentence is enough: what the idea is, why it caught my attention, and the next small thing I could try.",
      "It takes less than a minute, but it turns a passing thought into something I can return to when I have time and energy.",
      "The goal isn’t to collect more ideas. It’s to make the good ones easier to pick up again."
    ]
  }
];

const view = document.querySelector("#view");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const appLayout = document.querySelector(".app-layout");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const categories = ["All stories", "Build logs", "Ideas", "Everyday"];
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
let activeCategory = "All stories";
let query = "";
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
  const haystack = `${story.title} ${story.topic} ${story.excerpt} ${story.paragraphs.join(" ")}`.toLowerCase();
  return haystack.includes(search.toLowerCase());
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
  const matching = stories.slice(0, 10).filter((story) => {
    const categoryMatches = savedOnly || activeCategory === "All stories" || story.topic === activeCategory;
    const savedMatches = !savedOnly || saved.has(story.slug);
    return categoryMatches && savedMatches && storyMatches(story, query);
  });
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
        <h2>${heading}</h2>
        <p>${matching.length} ${matching.length === 1 ? "story" : "stories"} to settle into</p>
      </div>
      <div class="story-grid">
        ${matching.length ? matching.map(cardTemplate).join("") : `<div class="empty-state"><strong>${emptyTitle}</strong><p>${emptyCopy}</p></div>`}
      </div>
    </div>`;
  setActiveNav(savedOnly ? "saved" : "home");
  setupBannerCarousel();
  const vlogTrack = document.querySelector("#vlog-track");
  if (vlogTrack) {
    vlogTrack.addEventListener("scroll", updateVlogControls, { passive: true });
    updateVlogControls();
  }
}

function renderArticle(slug) {
  const story = stories.find((item) => item.slug === slug);
  if (!story) {
    view.innerHTML = `<div class="page-wrap"><div class="empty-state"><strong>That story isn’t here</strong><p>It may have moved, or the link might be out of date.</p><a class="back-link" href="#/home">${icon("back")} Back to all stories</a></div></div>`;
    setActiveNav("");
    return;
  }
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
        ${story.paragraphs.map((paragraph, index) => {
          if (index === 2 && story.paragraphs.length > 3) {
            return `<blockquote>${escapeHtml(paragraph)}</blockquote>`;
          }
          return `<p>${escapeHtml(paragraph)}</p>`;
        }).join("")}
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
          <p>I’m open to thoughtful projects, collaborations, and useful ideas. If you’re looking for help with a website, frontend work, or sharing a project through clear writing, let’s start a conversation.</p>
          <div class="hire-actions">
            <a class="hire-primary" href="#/socials">Get in touch <span aria-hidden="true">→</span></a>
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
            <h3>Websites &amp; blogs</h3>
            <p>A clear, welcoming home for your work, stories, portfolio, or community.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">02</span>
            <h3>Frontend experiences</h3>
            <p>Responsive pages with thoughtful interactions and a polished feel.</p>
          </article>
          <article class="hire-service-card">
            <span class="hire-service-number">03</span>
            <h3>Writing &amp; ideas</h3>
            <p>Shape project notes and technical ideas into useful, readable content.</p>
          </article>
        </div>
      </section>
      <section class="hire-brief">
        <div>
          <p class="eyebrow">A good first message</p>
          <h2>Tell me a little about it.</h2>
        </div>
        <p>Share what you’re building, the kind of help you need, and your timeline. I’ll get back to you through the social channel you choose.</p>
        <a href="#/socials" aria-label="Choose a social channel to contact Vishwas">Choose a way to connect <span aria-hidden="true">→</span></a>
      </section>
    </div>`;
  setActiveNav("hire");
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
    renderHome();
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
  if (location.hash !== "#/home") location.hash = "/home";
  else renderHome();
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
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

if (!location.hash) location.replace("#/home");
else renderRoute();
