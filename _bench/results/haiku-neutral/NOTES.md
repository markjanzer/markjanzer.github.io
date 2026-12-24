# Notes for adding to the site

The page is one static file, `site/index.html`, with its CSS inline. There is no build step. Open the file in a browser to preview it.

## Adding a post

1. In the Writing section, find `<ul class="posts">`. Add a new `<li>` at the top, newest first:

   ```html
   <li>
     <time datetime="2026-07-01">July 1, 2026</time>
     <h3><a href="/2026/07/01/post-slug.html">Post title</a></h3>
     <p>One sentence on what the post is about. Plain and specific, no hype.</p>
   </li>
   ```

2. Use the root-relative URL given in `content.md`. The `datetime` value is `YYYY-MM-DD`.
3. Keep the summary to one sentence. Do not describe health details or other private material.

## Adding a featured project

1. In the Projects section, find `<div class="featured">`. Add an `<article class="card">` at the end. Copy an existing card and change:
   - the `<h3>` link, or plain text if there is no public site
   - the `<p class="status">` line, such as "In progress", "Launched and running" or "Private"
   - the description (two to four sentences, first person is fine)
   - the `<p class="links">` line
   - the `<ul class="tags">` list
2. The grid takes one column on phones and two on wider screens, so cards wrap on their own.
3. Mark only the most important project as `card wide`. That card gets a large image. Use `images/` for any image, with `width` and `height` set to the real size.

## Adding a smaller project

Add an `<li>` to `<ul class="other-list">`, with a heading, one or two sentences and a `<p class="meta">` line listing the technologies. The list runs in two columns on wide screens.

## Keeping the design

- The look is "field notes": a warm paper background, a serif for headings and an ink-colored sans for body text. Colors and fonts are CSS variables at the top of the `<style>` block.
- Keep links underlined, and keep focus outlines. Keyboard users rely on them.
- The site-wide control goes in the bottom-right corner, about 240×48px. The page has `padding-bottom: 6rem` so the footer stays clear of it. Don't put essential links there.
- Respect `prefers-reduced-motion`. The page has almost no motion, and the existing rule turns off transitions and smooth scrolling.
- Don't add a large face photo or personal-brand copy. Keep the tone plain.
