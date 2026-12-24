# Notes for adding posts and projects

The design is called **Key Signature**. Every project is a key on a linear keyboard. Keys are laid out in a brick pattern (4 keys, then 3 keys offset by half a key), and each key plays a note from one pentatonic scale. Keep that idea intact when you add things.

Files:
- `site/index.html`: all the content and markup
- `site/style.css`: styles
- `site/keyboard.js`: sound and computer-keyboard playing (progressive enhancement; the keys work as plain links without it)
- `site/images/`: images

## Adding a project

1. Add a key to the keyboard in `index.html`. Keys live in `<ol class="keyrow">` rows.
   - A row holds 4 keys. The row after it is the shifted row, `<ol class="keyrow keyrow--shift">`, and holds 3 keys. Alternate them: 4, 3, 4, 3, and so on.
   - Each key is `<li><a class="key" href="#your-id" data-semi="N">...</a></li>`.
   - `data-semi` is a semitone offset from middle C. Use the pentatonic values in order: `0 2 4 7 9 12 14 16 19 21 24 26 28 31`. Each project key needs a unique value. Only 0 to 19 are wired to the computer keys A to L.
   - Put the letter in `.note`. It should be the note name for that semitone (C, D, E, G, A, C, D, E, G, A, C, D, E, G). Keep the letters in step with `data-semi`.
   - Keep the `.name` and `.teaser` (one short line, about 8 words).
2. Add a matching card in the `.projects` block, with `id` equal to the key's `href` target.
   - Featured projects use `<article class="project project--featured">` (two per row on desktop).
   - Smaller ones go in the `.more` block with `project project--small`, a dashed card.
   - Put a `<p class="project-key"><span>LETTER</span> Featured</p>` at the top, then `<h3>`, a `<p class="status">` (links, or "Private"/"Archived"), the description, and a `<p class="tech">` list.
   - The big featured card with a screenshot uses `project--wide`. Only one of these should exist; a second one would just be a normal featured card.
3. If you go past 7 keys, keep the 4/3 alternation. A row of 4 is followed by a row of 3, and so on.

## Adding a post

1. Add an `<li>` to `<ul class="posts">` in the Writing section, newest first.
   - `<time datetime="YYYY-MM-DD">` with a readable date.
   - `<a href="/YYYY/MM/DD/slug.html">` using the root-relative URL from `content.md`.
   - A one-sentence `<p>` teaser. Paraphrase the post. Do not invent claims, and leave out health details.

## Rules to keep

- Do not invent facts. If a fact isn't in `content/`, leave it out.
- Do not add a face photo or hiring language. The site is about projects and conversation.
- Use relative paths for your own files. Root-relative paths are only for posts and the feed.
- Leave the bottom-right corner (about 240x48px) clear. The page has bottom padding for the site-wide control.
- Test at 360px and at desktop width. The keyboard switches to a vertical list below 640px.
- Keep motion behind `prefers-reduced-motion` (already handled in `style.css`).
