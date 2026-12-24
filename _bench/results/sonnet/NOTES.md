# The Devil's Glass: how to add things

Every block on the page is a "case" with two sides: Mark's (`.face.mark`) and the
devil's advocate's (`.face.devil`). The glass, the "Object!" button and the
"Devil's side" switch all work on any `.case` automatically. No JS or CSS edits
are needed. Edit `site/index.html`; there is no build step.

## A project

Copy an existing `<article class="case project ...">` and put it next to its group:

- Featured: `class="case project half"`, before the first `small` one.
- Not featured: `class="case project small"`, before the "Things I've written" heading.
- `lead` (full width, with screenshot) is for one project only. To promote another,
  move the class and `<figure>` to it and make Chess Ascent a `half`.

Keep the order inside: name, one-line `.line`, short description, optional `.status`,
`.tech`, `.go` link. Rows fill themselves for any count. Also update the
button's `data-about` (the project name).

## A post

Copy a `<article class="case post">` and put it first (newest on top). Change both
sides: the date (`datetime` and text), URL (root-relative), title, blurb and `data-about`.

## Writing the devil's side

- `.obj`: the objection. One short sentence a sharp, friendly skeptic would say.
  Roughly 4 to 10 words. Aim at the work, not the person's worth.
- `.ans`: "In Mark's defense" (projects) or "From the post" (posts). One or two
  sentences. Concede what is true, then give the fact that answers it.
- Repeat the project link in the devil side's `.go`.
- Never invent facts, numbers, opinions or quotes, for either side. The devil may
  doubt; he may not make things up. Nothing about health.
- Keep the devil side about as long as Mark's side or shorter.
- Keep `inert` on `.face.devil` in the HTML.

Mark's side is in the first person. The devil talks about Mark in the third person.

## Style

Mark: pale paper, ink, Bricolage Grotesque (condensed for headings), blue links.
Devil: red `#c01d12`, cream `#fff2dd`, IM Fell English italic. Don't add colors or
fonts. New sections are a `case heading` with an `h2` and a `.big` devil retort.

## Check

Open the page at 360px and desktop widths, flip "Devil's side", and drag the glass
over the new block. Keep the last block's button clear of the bottom-right 240x48px.
