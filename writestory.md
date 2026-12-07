# Write a story on Field Notes

This guide explains how to write and publish a post with text, photos, videos, and diagrams.

Maintenance: Whenever the blog authoring workflow, media blocks, or publishing instructions change, update this guide in the same change.

The site is static: there is no separate admin dashboard or database. Posts live in [`blogs/posts.js`](./blogs/posts.js), and images and uploaded media live in the repository. The **Write a story** button opens the post data file on GitHub.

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

The `assets/blog-media/` folder already contains `sample-workbench.svg`, used by the rich-media example story at the top of `blogs/posts.js`.

Use short filenames with lowercase letters, numbers, and hyphens, for example `robot-prototype.webp`. Paths and capitalization must match exactly. Upload the media file before adding its path to the post.

### Image tips

- Use JPG, PNG, WebP, GIF, AVIF, or SVG for an in-article `image` block.
- Use SVG, PNG, or WebP for a `diagram` block.
- Add descriptive `alt` text so readers using assistive technology understand the image.
- Compress large images before uploading. A wide image around 1200 × 675 pixels works well for many photos.
- A `thumbnail` is separate from article images. If you omit it, the site displays the generated color cover instead.

### Video tips

- **YouTube:** use a YouTube video ID. For `https://www.youtube.com/watch?v=AbCdEf12345`, the ID is `AbCdEf12345`. For `https://youtu.be/AbCdEf12345`, it is the part after the slash. The ID must be 11 characters.
- **Uploaded video:** use an MP4 file in `assets/blog-media/`. MP4 files use your hosting storage and bandwidth, so YouTube is usually better for longer videos.
- The YouTube embed uses `youtube-nocookie.com`. If you have configured a restrictive Content Security Policy on your host, its `frame-src` must allow `https://www.youtube-nocookie.com`. Do not add `unsafe-eval` for video embeds.

## 3. Add a post

1. On the site, click **Write a story**. On mobile, open the sidebar to find it.
2. Sign in to GitHub with an account that can edit the repository.
3. In `blogs/posts.js`, add your story object near the beginning of the `window.fieldNotesStories` array, after the opening `[` and before the older stories.
4. Fill in the post details and add a `blocks` array.
5. Remove any example media blocks you are not using, or replace their paths and IDs with your own.

The homepage shows up to 10 stories, in array order. Put the newest stories first.

### Copyable rich-media post template

Replace the example text, date, filenames, and video ID. Upload each referenced file first. If you do not have a YouTube video or MP4, remove that block.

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
      videoId: "YOUR_11_CHARACTER_ID",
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
},
```

`YOUR_11_CHARACTER_ID` and the file paths above are placeholders. Replace them with real values or remove those blocks. An invalid media block displays an explanation in the article instead of rendering arbitrary HTML.

## 4. Choose the content format

Each story can use either:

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
- `blocks` or `paragraphs`: the article content.

The first story in `blogs/posts.js` is a working example with an in-article image, a YouTube embed, a Mermaid flowchart, and a quote. Its YouTube video is a Google for Developers demo; replace its ID when adapting the example for your own post.

## 6. Check and publish

Before committing:

- Check that the story object is inside the array and separated from neighboring objects with commas.
- Check that every filename, capitalization, and folder path matches the uploaded file.
- Replace `YOUR_11_CHARACTER_ID` with a real YouTube ID.
- Make sure you have not left an example MP4 or image path in the post unless that file exists.
- Preview the article locally by opening `index.html`, then click the story card. YouTube embeds may need to be checked on the hosted domain because browsers can restrict embeds opened from a local `file://` URL.

In GitHub, choose **Commit changes** and use a message such as `Add blog: What I learned building my project`. If Hostinger is connected for automatic deployment, wait for its deployment to finish. Otherwise, upload the changed post data and media files to Hostinger as well.

## Common fixes

- **Broken article image, diagram, or video:** Check the exact path, spelling, and capitalization. Article media blocks use `./assets/blog-media/`; cover thumbnails use `./assets/blog-thumbnails/`.
- **YouTube player does not appear:** Use the 11-character video ID, make sure the video allows embedding, and check Hostinger’s `frame-src` setting if you use a restrictive CSP.
- **Mermaid error:** Check the first line’s direction, use supported node syntax, and put only one connection on each line.
- **Page fails after editing:** Check for a missing comma, quote, bracket, or backtick in `blogs/posts.js`. Keep text as JavaScript strings; use `\"` to include a double quote inside a double-quoted string.
- **CSP warning mentions `eval`:** This site’s Mermaid renderer does not use `eval`. Do not add `unsafe-eval`; identify the script source shown alongside the browser’s actual warning.
