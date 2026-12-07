# Field Notes

A lightweight, static blog for GitHub Pages or another static host. It has no server, database, build step, or runtime dependencies, so it stays small and can run within tight memory and storage limits.

## Preview locally

Open `index.html` in a browser. The site uses hash-based navigation, so it works without a web server.

For step-by-step authoring, publishing, and media-compression instructions, see the [Write a story guide](./writestory.md).

## Publish a story

Add a compact story record near the beginning of `window.fieldNotesStories` in `blogs/posts.js`, then add its body in a separate file named `blogs/articles/<slug>.js`. For example, a story with the slug `building-a-small-robot` needs `blogs/articles/building-a-small-robot.js`.

The index record contains:

- `slug`: unique URL-safe identifier
- `title`, `topic`, `date`, `readTime`, `excerpt`
- `className`: choose one of `thumb-1` through `thumb-9` for the cover colours
- `cover`: short text shown on the cover
- `thumbnail` (optional): image path for the card thumbnail and article cover
- `keywords`: short search terms related to the story

The article file contains either a `paragraphs` array or a `blocks` array. The site loads the small index for listing and search, then loads an article body only when a reader opens it. The homepage displays five stories per page; use the Previous and Next buttons to browse more.

Search checks titles, topics, summaries, and `keywords`, not the unloaded article body. Add useful keywords to each index record if you want readers to find a story by a specific subject.

The “Write a story” button opens this repository’s `blogs/posts.js` editor on GitHub. On mobile, open the sidebar to find the button. Add the matching file under `blogs/articles/` as well, then commit both files to publish the story. Sample stories are included to preview the layout.

To use your own thumbnail, add the image to `assets/blog-thumbnails/` and set its relative path in the story object:

```js
thumbnail: "./assets/blog-thumbnails/my-cover.jpg",
```

The image is used on both the home-page card and article cover. Leave out `thumbnail` to use the generated colour cover instead. A sample image is included in `assets/blog-thumbnails/`.

## Add pictures, videos, and diagrams inside a story

For in-article media, add a `blocks` array to the article file. Blocks appear in the same order as the array. Use `paragraphs` for a text-only story or `blocks` for a mixed-media story.

Upload pictures, MP4 videos, and SVG/PNG diagrams to `assets/blog-media/`. The folder contains `sample-workbench.svg`, which is used by `blogs/articles/small-steps-big-projects.js`. In GitHub, open the folder and choose **Add file → Upload files**. Use simple filenames without spaces.

The first sample article is a working rich-media example with an in-article image, a YouTube embed, a Mermaid flowchart, and a quote. Its YouTube video is a Google for Developers demo; replace its video ID when adapting the example for your own post.

```js
window.fieldNotesArticles["building-a-small-robot"] = {
  blocks: [
    { type: "paragraph", text: "Start with a short introduction to the project." },
    {
      type: "image",
      src: "./assets/blog-media/robot-prototype.webp",
      alt: "The robot prototype on a workbench",
      caption: "The first version, before the wiring was tidied up."
    },
    {
      type: "youtube",
      videoId: "YOUR_VIDEO_ID",
      title: "Robot test run",
      caption: "Replace YOUR_VIDEO_ID with the 11-character ID from your YouTube link."
    },
    {
      type: "video",
      src: "./assets/blog-media/robot-test.mp4",
      caption: "A short, self-hosted test clip."
    },
    {
      type: "diagram",
      src: "./assets/blog-media/control-system.svg",
      alt: "Diagram showing the sensor, controller, and motor connections",
      caption: "The basic control-system layout."
    },
    {
      type: "mermaid",
      caption: "A simple test-and-revise workflow.",
      code: `flowchart TD
  Start[Start] --> Test{Does it work?}
  Test -->|Yes| Publish[Record the result]
  Test -->|No| Revise[Make a change]
  Revise --> Record[Record what changed]`
    },
    { type: "paragraph", text: "Finish with what you learned or what you plan to try next." }
  ]
};
```

Supported block types:

- `paragraph` and `quote`: use `text` for plain text. HTML and Markdown are not rendered.
- `image`: use a local JPG, PNG, WebP, GIF, AVIF, or SVG in `assets/blog-media/`, plus descriptive `alt` text.
- `youtube`: use the video ID from a YouTube URL, not the full URL. The video is embedded from YouTube’s privacy-enhanced domain. If your host sets a restrictive CSP, its `frame-src` must allow `https://www.youtube-nocookie.com`.
- `video`: upload an MP4 to `assets/blog-media/`. MP4 files use your hosting storage and bandwidth, so use YouTube for larger videos.
- `diagram`: upload an SVG, PNG, or WebP diagram and provide descriptive `alt` text.
- `mermaid`: write a Mermaid-style flowchart in `code`. The built-in renderer supports `flowchart TD`, `TB`, `BT`, `LR`, or `RL`; node labels in `[boxes]`, `{decisions}`, or `(rounded boxes)`; and one `-->`, `-.->`, or `==>` connection per line. Optional edge labels use `-->|label|`. Keep diagrams to 40 nodes and 60 connections. It does not support every Mermaid feature, such as subgraphs or styling directives.

Keep the post fields and media paths accurate; an invalid block shows an error in the article instead of rendering unsafe HTML. The Mermaid renderer is built into the site and does not use `eval` or an external rendering script.

## Showcase projects

Edit the `window.fieldNotesProjects` array in `projects/projects.js` to add or update your work. The Projects page shows the full list, while the homepage shows the first three above the Twitch player. The starter entry is this website; project entries include a title, category, status, description, tools, project link, and source link.

## Share useful links

Add links you want to recommend to the `window.fieldNotesUsefulLinks` array in `blogs/useful-links.js`. Each entry has a `title`, `url`, `category`, and `description`. The “Useful links” page is linked from the sidebar; its starter resources are marked as samples. Static hosting does not automatically discover new files, so add each new entry to the array in that file.

## Change the homepage banners

Upload banner images to `assets/banners/`, then add an entry for each image to the `window.fieldNotesBanners` array in `assets/banners/banners.js`:

```js
{
  image: "./assets/banners/my-banner.webp",
  alt: "A short description of the image",
  eyebrow: "OPTIONAL SMALL LABEL",
  title: "A heading for this slide",
  caption: "A short line to show below the heading",
  ctaLabel: "Optional button",
  ctaHref: "#/hire"
}
```

The first slide links to the Hire me page and the second to the donation/support page. Each entry becomes a slide. The carousel advances automatically and also has arrow, dot, keyboard, and touch controls. Because this is a static site, it cannot automatically discover newly uploaded files; adding the image entry to `banners.js` makes it appear. The starter SVG banners can be removed from that list when you add your own.

## Add your donation QR

In `app.js`, find `renderSupport()` and replace the `qr-placeholder` block with an `<img>` pointing to your own QR image, for example:

```html
<img class="donation-qr" src="./donation-qr.png" alt="Scan to support the blog" />
```

Add your QR image to the repository and keep the preview-placeholder disclaimer removed only after it has been replaced with a real payment QR.

## Included features

- Responsive YouTube-inspired header, sidebar, category chips, and story cards
- Home page shows five blog posts per page; story metadata lives in `blogs/posts.js`, while each full article is loaded from `blogs/articles/<slug>.js` only when opened. The page also has a carousel with up to 10 vlog thumbnails; update `recentVlogs` in `app.js`
- Optional blog thumbnails can be uploaded to `assets/blog-thumbnails/`; articles support in-post images, YouTube embeds, MP4 videos, uploaded diagrams, and Mermaid-style flowcharts
- Recent projects appear above the Twitch player, which shows stream details when live
- For real vlog entries, update the video URL, title, thumbnail label, and `className` in `recentVlogs`, then set `isSample` to `false`
- Hire page is linked from the top bar and sidebar; update its service descriptions and contact links in `renderHire()` in `app.js`
- Projects and Useful links pages are linked from the sidebar; Projects is also linked from Hire Me, and mobile visitors can open “Write a story” from the sidebar
- Search across story titles, topics, summaries, and index keywords
- Individual article pages, browser back/forward navigation, and share links
- Like/dislike votes and displayed counts are stored locally in each reader’s browser; they are not shared or aggregated
- Saved stories stored in the visitor’s browser
- Social links page for GitHub, Instagram, YouTube, Twitch, X, Threads, LinkedIn, and Discord; the footer has icon links for each, and the desktop header has GitHub, Instagram, and YouTube shortcuts
- Donation page with a non-functional QR preview placeholder
