# Notes for editing the site

The design is called **Scoresheet**: warm paper, dark ink, and one red "pen" colour, with numbered lists ruled like a chess scoresheet. Serif (Newsreader) for everything you read; mono (IBM Plex Mono) only for labels, dates, statuses and tech lists. No JavaScript, no build step.

Files: `site/index.html`, `site/style.css`, `site/chess-ascent.jpg`. Colours and fonts are CSS variables at the top of `style.css` (light and dark sets). Use the existing variables; don't add colours.

## Add a post

In `index.html`, find `<!-- POSTS: newest first -->` and add a new `<li>` at the **top** of `ul.posts`:

```html
<li>
  <a href="/2026/07/01/post-slug.html">
    <time datetime="2026-07-01">1 Jul 2026</time>
    <h3>Post title, as written</h3>
    <p>One or two plain sentences saying what the post is about.</p>
  </a>
</li>
```

- Use the root-relative post URL (starting with `/`).
- The summary is 20 to 35 words, in Mark's plain voice, taken from the post. Don't put personal health details in it.
- Then update the "Read" line in the hero (`ol.moves`, second item) to point at the newest post: its `href`, the short title, and the `<small>` line.
- The list is designed for many rows. Past about eight posts, keep the newest six here and add a link to an archive page under the RSS link in the side column.

## Add a project

Projects are numbered automatically by CSS counters, in document order. Never type the numbers. There are three sizes:

1. **Lead** (`article.project.lead`): one only, the project with a screenshot. Leave as is unless Mark names a new flagship.
2. **Featured card** (`article.project.card` inside `div.grid`): two columns on wide screens. Add new featured projects here.
3. **Row** (`li.project.row` inside `ul.rows`, under "Also"): for smaller, older or archived projects.

Featured card template:

```html
<article class="project card">
  <header>
    <h3><a href="https://example.com">Project name</a></h3>
    <span class="status">Launched</span>            <!-- optional; omit if unknown -->
  </header>
  <p class="pitch">One short sentence saying what it is.</p>
  <p>Two or three sentences on what it does for the person using it.</p>
  <details>                                           <!-- optional -->
    <summary>How it’s built</summary>
    <p>Background, the hard part, or the stack story.</p>
  </details>
  <p class="tech">Tech · Separated · By · Middle dots</p>
  <p class="go"><a href="https://example.com">Verb the thing <span aria-hidden="true">↗</span></a></p>
</article>
```

Row template:

```html
<li class="project row">
  <div class="row-head">
    <h4>Project name</h4>                             <!-- wrap in <a> if there is a link -->
    <span class="status">Archived</span>
  </div>
  <div class="row-body">
    <p>Two sentences.</p>
    <details><summary>More</summary><p>Extra background.</p></details>
    <p class="tech">Tech · List</p>
  </div>
</li>
```

Rules of thumb:

- If a project has no public link, leave the title unlinked and drop the `.go` line. Say so in the status (for example "Private").
- Status is a short factual phrase in sentence case. Only state what Mark has said.
- The `.pitch` line is italic and under ten words. The first paragraph is about what the thing does; the build story goes inside `<details>`.
- The `.go` link text names the action ("See the rankings", "Join the waitlist"), with ↗ for external sites.
- An odd number of cards is fine; the grid leaves the last cell empty.
- If the featured grid passes eight cards, move the least active ones down to rows.
- The `p.next` strip at the end of the section is for one upcoming thing (currently hone). When it launches, turn it into a card and remove or reuse the strip.

## Other things to keep

- The side column heading plus note for each section (`div.side`) stays short: a heading and at most one sentence.
- The bottom-right corner is reserved for a fixed site-wide control (about 240×48px). The footer keeps its text left-aligned with empty space beneath; don't put links or text in the bottom-right.
- Links to posts and `/feed.xml` are root-relative; the site's own files (`style.css`, images) are relative. Copy new images into `site/` and give screenshots `width`/`height` attributes.
- Tone: first person, plain, a little dry. No personal-brand language, no photo of Mark as a hero image, nothing that reads as a pitch for hiring him.
- Don't add facts that Mark hasn't supplied.

## The post page

Posts opened from this homepage are read in the same design. In the repo the homepage lives in `v/fable-neutral/` (the `site/` paths above mean that folder).

- Layout: `_layouts/v-fable-neutral.html`. Styles: `v/fable-neutral/post.css`, loaded after the homepage's `style.css` and using its colour and font variables. No JavaScript of its own.
- Adding a post needs **no change to the layout**. Add the post to `_posts/` as usual, add its stub page under `v/fable-neutral/YYYY/MM/DD/slug.html` the same way the existing three are set up, then add it to the homepage list as described in "Add a post", linking to `/v/fable-neutral/YYYY/MM/DD/slug.html`.
- Everything on the post page comes from the post (title, date, content) or is fixed site chrome. Don't add per-post copy to the layout.
- "More writing" lists the other posts automatically, newest first, up to six. "All writing" goes to the homepage's `#writing` section.
- The small red numbers beside `##` headings are added by CSS, like move numbers on a scoresheet. They are decoration and not part of Mark's text. Only `##` headings are numbered; `###` and below are not.
- Styled and tested: headings, bold, italics, links, lists, horizontal rules, blockquotes, inline code, code blocks, images, tables and footnotes. Wide code blocks and tables scroll sideways inside the column.
- An image caption can be written as an italic line directly after the image in the same paragraph (`![alt](src)` followed by `*caption*`); it is set in the small mono style.
- The bottom-right corner is kept clear for the version switcher: the footer text is left-aligned with empty space beneath it.
