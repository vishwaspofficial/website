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
- `paragraphs`: an array of story paragraphs

The “Write a story” button opens this repository’s `app.js` editor on GitHub. Commit your changes to publish them. Sample stories are included to preview the layout.

## Add your donation QR

In `app.js`, find `renderSupport()` and replace the `qr-placeholder` block with an `<img>` pointing to your own QR image, for example:

```html
<img class="donation-qr" src="./donation-qr.png" alt="Scan to support the blog" />
```

Add your QR image to the repository and keep the preview-placeholder disclaimer removed only after it has been replaced with a real payment QR.

## Included features

- Responsive YouTube-inspired header, sidebar, category chips, and story cards
- Search across story titles, topics, summaries, and article text
- Individual article pages, browser back/forward navigation, and share links
- Saved stories stored in the visitor’s browser
- Donation page with a non-functional QR preview placeholder
