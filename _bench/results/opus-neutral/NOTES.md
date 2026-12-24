# Adding to the site

Static files, no build step: `site/index.html`, `site/style.css`, and `site/toys.js` for the demos in the project panels.

## The idea

White page, plain type, and one coloured panel per featured project. Each panel lets the visitor try a small, true piece of the project's idea. Copy is first person, short and specific, and a bit self-aware. No pitch for hiring Mark.

## Add a post

Copy an `<li>` to the top of `.posts` in `#writing`: linked title, one or two sentences in Mark's voice, then `<time datetime="YYYY-MM-DD">`. Use the root-relative post URL. Leave health details out of the description. The list can grow as long as you like.

## Add a featured project

Copy an `<article class="project">` inside `.projects`. Keep exactly five children in this order, because neighbours share row heights: `.panel`, `h3`, description `p`, `p.go` (button, or a line saying it isn't public), `p.tech`.

- Normal projects sit two to a row. `class="project wide"` fills a row and uses the `.split` text layout (see `#keyboard`). Avoid leaving a single normal project alone beside an empty half: add a second one, or make it wide.
- Panel colours: `blue`, `green`, `coral`, `yellow`, `lilac`. Text on them is always `--ink`. Reuse a colour rather than add a sixth, but not on adjacent panels.
- For a screenshot, use `class="panel blue shot"` with an `<img>` that has width, height and alt text. Keep the file in `site/images/`, about 1400px wide.
- For a demo, put `data-toy="name"`, `role="group"`, an `aria-label` and a `<noscript>` line on the panel, then add `toys.name = root => {...}` in `toys.js`. Use real buttons in `.controls`, and a `.note` saying what is real and what is made up. No autoplay, and no sound before a click.
- Add `<span class="status">In progress</span>` to the `h3` if it isn't launched.

If the project covers a new interest, consider a coloured link in the `h1`. Keep that list to about five.

## Add a smaller project

Copy an `<article>` in `.more`: `h3`, a short paragraph with any link inline, and `p.tech`. They sit three to a row. When hone launches, move it up to a featured project or remove its "Coming soon" label.

## Keep in mind

- Lichess ratings in the footer are dated. Update the numbers and the date together.
- The bottom-right corner (about 240×48px) is reserved for a site-wide control. The footer's bottom padding leaves room for it.
- Check at 360px, 800px and 1440px, and by keyboard.
