# Date Due: maintenance notes

The homepage is a flashcard deck. Every piece of content is an index card (`<article class="card" data-card>`), and `deck.js` turns each card into a review question in the hero's reviewer and gives it a "Date due" slip. Review state lives in the visitor's `localStorage` (`mj-deck-v1`), keyed by the card's `id`.

Files: `site/index.html` (all content), `site/style.css`, `site/deck.js` (no content in it; you should not need to edit it), `site/chess-ascent.jpg`.

## Every card needs

- a unique, stable `id` (never rename one: visitors' review history is keyed on it)
- `data-card`, and `data-kind` (`Project`, `Post`, `About`, `Experience`, `Contact`)
- `data-q`: one question the card's own text answers. First person ("What did I…"), under about 20 words.
- `data-a`: the answer, one or two sentences, facts only from the card. Escape `&` as `&amp;` and avoid double quotes.
- `<p class="card__top"><span class="card__no"></span>…</p>` first. Leave the span empty: the catalogue number (PRJ 04, POST 02…) is a CSS counter.

The slip, the counts in the top bar and the review queue all update on their own.

## Add a post

Copy an `<article class="card card--post">` in `#writing .grid--posts` and put the new one **first** (newest first). Change `id` (`post-…`), the `<time datetime>` and its text, the title link (root-relative URL like `/2026/05/06/slug.html`), a one- or two-sentence blurb, and `data-q` / `data-a`. Pick a question whose answer is the post's main point.

## Add a project

- Featured: copy an `<article class="card card--feature">` into `#projects .grid--feature`. Two short paragraphs, a `<p class="tech">` line joined with ` · `, and a `<p class="card__links">` if there is a public URL (also link the `<h3>`). Optional status pill: `<span class="tag">Launched</span>` inside `card__top`. An image goes in a `<figure>` with real `width`/`height` and alt text; add `card--photo` so the card spans two rows on desktop. Copy the image into `site/`.
- Smaller: copy a plain `<article class="card">` into `.grid--minor`. One paragraph.

Grids wrap by themselves (2 columns featured, 3 for minor projects and posts on desktop, 1 on phones), so there is no limit to plan around.

## Keeping to the design

- Voice: Mark's, first person, plain and a little dry. No personal-brand language, and nothing that isn't true.
- Everything sits on a card; only drawer headings and sticky notes sit on the green desk.
- Yellow `.sticky` notes are the devil's advocate: an objection in bold, then a short italic reply in a `<span>`. Use them sparingly (two on the page now) and only to argue with the site itself.
- Colours: red is rules and card numbers, blue is links and "new", green is "due". Fonts: Bricolage Grotesque for headings, Source Serif 4 for reading, IBM Plex Mono for labels.
- Keep the bottom-right corner clear (about 240×48px is reserved for a site-wide control); the footer's bottom padding exists for that. Don't add fixed-position elements.
- Keep the burrito post's health details off this page.
