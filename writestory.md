# Write a story on Field Notes

This guide explains how to write and publish a post with text, photos, videos, and diagrams.

Maintenance: Whenever the blog authoring workflow, media blocks, or publishing instructions change, update this guide in the same change.

The site is static: there is no separate admin dashboard or database. The small story index lives in [`blogs/posts.js`](./blogs/posts.js), while each full article body lives in its own file under [`blogs/articles/`](./blogs/articles/). Images and uploaded media live in the repository. The **Write a story** button opens the index file on GitHub.

## 1. Plan your story

A clear post can follow this simple outline:

1. **Start with a hook.** What did you notice, want to build, or get stuck on?
2. **Give context.** What were you trying to do? What tools or constraints mattered?
3. **Show the process.** Include a photo, short video, or diagram where it helps explain something.
4. **Share the result.** What worked, what did not, and what surprised you?
5. **End with a takeaway.** What would you try next? What might help someone reading this?

Use your own experience and voice. A short, specific build log is better than adding filler. Choose a title that tells readers what the post is about, then write a one-sentence excerpt that makes them want to open it.

## 2. Upload photos and videos

In the GitHub repository, open the relevant folder and select **Add file → Upload files**:

- `assets/blog-thumbnails/` is for the optional cover thumbnail shown on the homepage card and at the top of the article.
- `assets/blog-media/` is for photos and diagrams that appear inside the article, plus MP4 video files.

The `assets/blog-media/` folder already contains `sample-workbench.svg`, used by the rich-media example in `blogs/articles/small-steps-big-projects.js`.

Use short filenames with lowercase letters, numbers, and hyphens, for example `robot-prototype.webp`. Paths and capitalization must match exactly. Upload the media file before adding its path to the post.

### Image tips

- Use JPG, PNG, WebP, GIF, AVIF, or SVG for an in-article `image` block.
- Use SVG, PNG, or WebP for a `diagram` block.
- Add descriptive `alt` text so readers using assistive technology understand the image.
- Compress large images before uploading. A wide image around 1200 × 675 pixels works well for many photos; aim for roughly 100–300 KB when the image still looks clear.
- A `thumbnail` is separate from article images. If you omit it, the site displays the generated color cover instead.

### Video tips

- **YouTube:** use a YouTube video ID. For `https://www.youtube.com/watch?v=AbCdEf12345`, the ID is `AbCdEf12345`. For `https://youtu.be/AbCdEf12345`, it is the part after the slash. The ID must be 11 characters.
- **Uploaded video:** use an MP4 file in `assets/blog-media/`. MP4 files use your hosting storage and bandwidth, so YouTube is usually better for longer videos.
- The YouTube embed uses `youtube-nocookie.com`. If you have configured a restrictive Content Security Policy on your host, its `frame-src` must allow `https://www.youtube-nocookie.com`. Do not add `unsafe-eval` for video embeds.

### Compress articles and media

- **Article text:** the site loads the full article only after a reader opens it, and the host can compress JavaScript text files with Brotli or Gzip. Keep writing in the normal `.js` files; do not zip them or upload manually compressed `.gz` copies. If Hostinger offers a Brotli/Gzip setting for text assets, enable it. You can check the article request in your browser’s Network panel for a `Content-Encoding: br` or `gzip` response.
- **Keep writing focused:** remove repeated explanations and unrelated detail, but do not remove context readers need. Short paragraphs and useful headings make long articles easier to read; they do not require a special compression format.
- **Photos and thumbnails:** resize close to the largest display size (about 1200 pixels wide for an in-article image) and export as WebP or AVIF when possible. Use JPG for photos if those formats are inconvenient. Avoid uploading an original camera image when a smaller export looks the same on the page.
- **Diagrams:** prefer a simple SVG for crisp lines and small file size. For raster diagrams, use WebP or PNG at the size readers will see; PNG is useful when transparency or sharp text matters.
- **Video:** YouTube is usually the best choice for longer clips because MP4s take substantial repository storage and visitor bandwidth. If you upload a short MP4, export H.264 video with AAC audio at 720p; around 2–5 Mbps is a reasonable starting point. At that rate, one minute is roughly 15–38 MB. Article videos do not load on the homepage, but a reader who opens the article still has to stream the clip.
- **Check before uploading:** compare the exported image or video with the original, confirm that important details remain readable, and keep the smaller file only if it still looks good.

## 3. Add a post

1. On the site, click **Write a story**. On mobile, open the sidebar to find it.
2. Sign in to GitHub with an account that can edit the repository.
3. In `blogs/posts.js`, add a small metadata object near the beginning of the `window.fieldNotesStories` array, after the opening `[` and before older stories.
4. In GitHub, choose **Add file → Create new file** and enter `blogs/articles/<slug>.js`, replacing `<slug>` with the exact slug from the index record.
5. Add the article’s `paragraphs` or `blocks` to that file. Upload any referenced media to the appropriate folder.
6. Commit the index, article, and media files together so the story and its content are published at the same time.

The homepage shows five stories per page, in array order. Put the newest stories first. The lightweight index contains metadata for all stories so that pagination and filtering work; the full text and media blocks are fetched only when a reader opens a story. Search checks the title, topic, excerpt, and `keywords` in the index, not the unloaded article body.

### Copyable story templates

Add this record to `blogs/posts.js`. Replace the slug and details, and add a few useful search keywords:

```js
{
  slug: "my-project-build-log",
  title: "What I learned building my project",
  topic: "Build logs",
  date: "Dec 7, 2026",
  readTime: "5 min read",
  className: "thumb-1",
  cover: "start with a small version",
  thumbnail: "./assets/blog-thumbnails/my-cover.jpg",
  excerpt: "A one-sentence preview that explains what readers will learn.",
  keywords: ["prototype", "robot", "testing"],
},
```

Create `blogs/articles/my-project-build-log.js` with the article body. Replace the example text, filenames, and video ID. Upload referenced files first; remove any media blocks you are not using.

```js
window.fieldNotesArticles["my-project-build-log"] = {
  blocks: [
    {
      type: "paragraph",
      text: "Introduce the project. What did you want to make, and why?"
    },
    {
      type: "image",
      src: "./assets/blog-media/prototype.jpg",
      alt: "The first prototype on a workbench",
      caption: "Describe what readers are seeing."
    },
    {
      type: "paragraph",
      text: "Explain what you tried, what happened, and what you changed."
    },
    {
      type: "youtube",
      videoId: "M7lc1UVf-VE",
      title: "A short title describing the video",
      caption: "Optional caption shown below the video."
    },
    {
      type: "video",
      src: "./assets/blog-media/test-run.mp4",
      caption: "Optional caption for your uploaded MP4."
    },
    {
      type: "diagram",
      src: "./assets/blog-media/system.svg",
      alt: "Diagram showing how the sensor connects to the controller",
      caption: "Optional caption explaining the diagram."
    },
    {
      type: "mermaid",
      caption: "A simple flow showing the steps you took.",
      code: `flowchart TD
  Idea[Choose an idea] --> Build[Make a small version]
  Build --> Test[Test it]
  Test --> Learn[Write down what happened]`
    },
    {
      type: "quote",
      text: "A short sentence you want to emphasize."
    },
    {
      type: "paragraph",
      text: "End with your main takeaway or the next thing you plan to try."
    }
  ]
};
```

The YouTube ID above is an example; replace it with your own 11-character video ID. The metadata `slug`, article filename, and `window.fieldNotesArticles` key must match exactly. An invalid media block displays an explanation in the article instead of rendering arbitrary HTML.

## 4. Choose the content format

Each article file in `blogs/articles/` can use either:

- `paragraphs`: a simple array of plain-text paragraphs, as used by older stories; or
- `blocks`: an ordered array of text and media items, for a mixed-media story.

When `blocks` is present, it is used for the article body instead of `paragraphs`. Use one format per story.

### Supported blocks

| `type` | Required fields | What it displays |
| --- | --- | --- |
| `paragraph` | `text` | A paragraph of plain text. |
| `quote` | `text` | A highlighted quote. |
| `image` | `src`, `alt` | An in-article image; optional `caption`. |
| `youtube` | `videoId` | A YouTube embed; optional `title` and `caption`. |
| `video` | `src` | A locally uploaded MP4 with playback controls; optional `caption`. |
| `diagram` | `src`, `alt` | An uploaded SVG, PNG, or WebP diagram; optional `caption`. |
| `mermaid` | `code` | A flowchart generated from the supported Mermaid-style syntax; optional `caption`. |

Text blocks are plain text. Markdown formatting and raw HTML are not rendered. Use separate blocks to place text, images, and videos where you want them in the article.

### Mermaid flowcharts

The built-in renderer supports simple flowcharts without an external script or `eval`. Start with a direction:

```text
flowchart TD
```

Supported directions are `TD`, `TB`, `BT`, `LR`, and `RL`. Add one node or one connection per line:

```text
flowchart TD
  Start[Start] --> Choice{Does it work?}
  Choice -->|Yes| Finish[Record the result]
  Choice -->|No| Revise[Make a change]
```

Node labels can use `[box]`, `{decision}`, or `(rounded box)` shapes. Connections can use `-->`, `-.->`, or `==>`; an optional connection label uses `-->|label|`. Keep diagrams to 40 nodes and 60 connections. This is a supported subset, not the full Mermaid language: subgraphs, styling directives, and multiple connections on one line are not supported.

## 5. Fill in the post details

- `slug`: unique, lowercase URL text with hyphens, such as `"my-project-build-log"`. Do not reuse another story’s slug.
- `title`: the article headline.
- `topic`: preferably `Build logs`, `Ideas`, or `Everyday`, which match the homepage filters.
- `date`: display text, for example `"Dec 7, 2026"`.
- `readTime`: an estimate such as `"4 min read"`; the site does not calculate this automatically.
- `className`: choose `thumb-1` through `thumb-9`.
- `cover`: short text for the generated cover if there is no thumbnail.
- `thumbnail`: optional path to the cover image in `assets/blog-thumbnails/`.
- `excerpt`: a concise summary shown on the card and article header.
- `keywords`: optional search terms, such as `["prototype", "testing"]`. Search checks these along with the title, topic, and excerpt.

Article content is not stored in `blogs/posts.js`. Put either `paragraphs` or `blocks` in `blogs/articles/<slug>.js`; the filename and the key inside `window.fieldNotesArticles` must match the metadata slug. The first example, `blogs/articles/small-steps-big-projects.js`, includes an in-article image, a YouTube embed, a Mermaid flowchart, and a quote. Its YouTube video is a Google for Developers demo; replace its ID when adapting the example for your own post.

## 6. Check and publish

Before committing:

- Check that the story object is inside the array and separated from neighboring objects with commas.
- Check that the metadata slug, article filename, and article data key all match exactly.
- Check that every media filename, capitalization, and folder path matches the uploaded file.
- Make sure you have not left an example MP4 or image path in the article unless that file exists.
- Preview the article locally by opening `index.html`, then click the story card. YouTube embeds may need to be checked on the hosted domain because browsers can restrict embeds opened from a local `file://` URL.

In GitHub, choose **Commit changes** and use a message such as `Add blog: What I learned building my project`. If Hostinger is connected for automatic deployment, wait for its deployment to finish. Otherwise, upload the changed post data and media files to Hostinger as well.

## Common fixes

- **Broken article image, diagram, or video:** Check the exact path, spelling, and capitalization. Article media blocks use `./assets/blog-media/`; cover thumbnails use `./assets/blog-thumbnails/`.
- **YouTube player does not appear:** Use the 11-character video ID, make sure the video allows embedding, and check Hostinger’s `frame-src` setting if you use a restrictive CSP.
- **Mermaid error:** Check the first line’s direction, use supported node syntax, and put only one connection on each line.
- **Story content does not load:** Check that `blogs/articles/<slug>.js` exists and that its key matches the slug in `blogs/posts.js`. Check the browser console for a syntax error.
- **Page fails after editing:** Check for a missing comma, quote, bracket, or backtick in the file you changed. Keep text as JavaScript strings; use `\"` to include a double quote inside a double-quoted string.
- **CSP warning mentions `eval`:** This site’s Mermaid renderer does not use `eval`. Do not add `unsafe-eval`; identify the script source shown alongside the browser’s actual warning.
