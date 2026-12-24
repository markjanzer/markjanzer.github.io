# Adding to the site

The homepage is static files in `v/sonnet-neutral/`: `index.html`, `style.css`, `puzzle.js`, `images/`. It uses relative paths for them. Posts are rendered by `_layouts/v-sonnet-neutral.html`, styled by `style.css` plus `post.css` (root-relative, since posts sit in deeper folders). Jekyll builds the site.

## A post
Add it to `_posts/` and run `_scripts/version-posts`, which creates its page in this design. The post layout needs no edits (its "More writing" list updates itself). The homepage list is by hand: in `<ol class="posts">`, add a new `<li>` at the top (newest first): `<time datetime="YYYY-MM-DD">`, `<h3><a href="/v/sonnet-neutral/YYYY/MM/DD/slug.html">` title, and one plain sentence saying what the post is about. Keep health details out.

## A featured project
Add an `<article class="card">` inside `.featured`: `.state` (status or topic), `<h3>`, two or three short sentences, `.tech`, then a last `<p>` with one `.go` link that says what the visitor can do ("Join the waitlist", not "Website"). The grid handles odd counts.
Only one card has `.lead` (full width with a screenshot, currently Chess Ascent) and it must stay first. To promote another, move the class and give it the same `.body` / `.shot` structure.

## A smaller project
Add an `<li>` to `ul.rows`: `<h4>`, one or two sentences, `.tech` (with a code link if public). `<span class="tag">archived</span>` if relevant.

## Voice
First person, plain and specific, a little self-aware. No personal-brand language, and not a pitch for hiring. Don't add facts Mark hasn't given.

## Other
- `style.css` is shared with the post pages; after changing it, check a post too. Keep the bottom padding on `.after` in `post.css` for the switcher.
- Lichess ratings are a dated snapshot in `#hello`; update the date with the numbers.
- When hone launches, move it from `.next` into the project cards.
- Keep the bottom padding on `.hello`: a 240x48 control sits fixed at bottom right.
- If you change the puzzle position, check it still has exactly one mate (`puzzle.js` exports `START`, `legal`, `move`, `isMate` under Node).
