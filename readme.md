# Field Notes

A lightweight, static blog for GitHub Pages or another static host. It has no server, database, build step, or runtime dependencies, so it stays small and can run within tight memory and storage limits.

## Preview locally

Open `index.html` in a browser. The site uses hash-based navigation, so it works without a web server.

## Publish a story

Open `app.js` and add a story object to the `stories` array. Each story has:

- `slug`: unique URL-safe identifier
- `title`, `topic`, `date`, `readTime`, `excerpt`
- `className`: choose one of `thumb-1` through `thumb-9` for the cover colours
- `cover`: short text shown on the cover
- `thumbnail` (optional): image path for the card thumbnail and article cover
- `paragraphs`: an array of story paragraphs

The “Write a story” button opens this repository’s `app.js` editor on GitHub. Commit your changes to publish them. Sample stories are included to preview the layout.

To use your own thumbnail, add the image to `assets/blog-thumbnails/` and set its relative path in the story object:

```js
thumbnail: "./assets/blog-thumbnails/my-cover.jpg",
```

The image is used on both the home-page card and article cover. Leave out `thumbnail` to use the generated colour cover instead. A sample image is included in `assets/blog-thumbnails/`.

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
- Home page shows up to 10 blog posts and has a carousel with up to 10 vlog thumbnails; update `stories` and `recentVlogs` in `app.js` with your own content
- Optional blog thumbnails can be uploaded to `assets/blog-thumbnails/`; the Twitch player appears above Recent vlogs on the hosted site and shows stream details when live
- For real vlog entries, update the video URL, title, thumbnail label, and `className` in `recentVlogs`, then set `isSample` to `false`
- Hire page is linked from the top bar and sidebar; update its project descriptions and contact links in `renderHire()` in `app.js`
- Search across story titles, topics, summaries, and article text
- Individual article pages, browser back/forward navigation, and share links
- Like/dislike votes and displayed counts are stored locally in each reader’s browser; they are not shared or aggregated
- Saved stories stored in the visitor’s browser
- Social links page for GitHub, Instagram, YouTube, Twitch, X, Threads, LinkedIn, and Discord
- Donation page with a non-functional QR preview placeholder
