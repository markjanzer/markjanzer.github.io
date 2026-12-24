# Adding to this site

The page is a rap written in a version of the notation Mark built in college (the Rap Analysis project). Spacing shows timing, bold shows emphasis, color shows rhyme, and bracketed ad-libs are the devil's advocate. The verses talk about Mark in the third person. The plain text is Mark, in the first person. The homepage lives in `v/opus/`: `index.html`, `style.css` and `bars.js`. Those files have no build step of their own.

## Writing a bar

One line of rap is one element with class `bar`:

```html
<p class="bar" data-bar="^learn a ^chord once | ^slide it ^up . | the ^shape:ay will ^stay:ay | the ^same:ay - .">Learn a chord once, slide it up. The shape will stay the same.</p>
```

`data-bar` has 4 beats split by `|`, with exactly 4 steps in each, separated by spaces. A step is one of:

| Write | Meaning |
| --- | --- |
| `word` | a syllable, one step long |
| `^word` | stressed (bold) |
| `puz- zle` | a word split over steps: end every part but the last with `-` |
| `word:ay` | rhyme color. For a split word: `^puz:uh- zle` |
| `-` | hold the previous syllable one more step |
| `.` | silence |
| `(oh_no)` | ad-lib, one step. `_` becomes a space |

The text inside the tag is the same line in normal spelling, for screen readers and for when scripts are off.

Rhyme colors go by vowel sound, and are the same all over the page: `ay` play, `ee` key, `eh` chess, `i` rhyme, `o` phone, `oo` you, `uh` puzzle, `aw` song, `a` rap. Color only syllables that rhyme with something nearby. Leave other vowels plain.

The browser console warns if a beat doesn't have 4 steps, if a vowel is unknown, or if a syllable is held across the middle of the bar. Phones break the bar there, so step 9 can't be `-`. Always check it.

What makes a good bar:

- Two bars that rhyme on the last beat, ideally with a rhyme or two inside.
- True. The joke comes from the facts, never from made-up ones. Tease Mark a little; don't brag.
- Stresses mostly on steps 1 and 3 of a beat, where you would say them.
- Short syllables. Seven or more letters in one step gets squashed.
- At most one ad-lib per bar, near the end, and not on every bar.

Say it out loud, then press "Play the page".

## Add a project

Copy an `<article class="verse">` in `#projects`. Order: `.name` (the project in an `h3`, then a link or a short status), two bars, then `.about`. In `.about` the first paragraph says what it is; status and `.tech` follow and sit on the right. For a screenshot, copy the `<figure>` from Chess Ascent, put the image in `v/opus/` and set its width, height and alt text.

Smaller projects go in `.b-sides` with class `verse small`, one bar each. They sit two to a row. To demote a project, move it there and cut a bar.

## Add a post

Copy an `<article class="verse post">` to the top of `#writing`. The real title goes in the `h3` link as written, with a `<time>` after it. Then set the title itself as one or two bars inside `<a class="title">` using `<span class="bar">`. Don't rewrite the title to make it rhyme. Color its strong vowels and use silence to phrase it. Finish with one or two plain sentences in `.about`. Link to the post's page in this version, `/v/opus/YYYY/MM/DD/name.html`, in both links.

### The post's own page

`_scripts/version-posts` creates an empty page for the post in `v/opus/`. Put the same bars in its front matter, so the title is set as rap there too:

```yaml
---
bars:
  - "^you're a ^ter- ri- | ble . ^game:ay . | de- ^sign:i - er | . . . (rude)"
---
```

Use one list item per bar, always in double quotes. If you leave `bars` out, each word of the title gets its own step, with no rhyme colors. That works, but real bars look better.

Nothing else needs writing. The layout is `_layouts/v-opus.html`, with `v/opus/post.css` and `v/opus/post.js` on top of the homepage's `style.css` and `bars.js`. It shows the three newest other posts, and the strip under the header fills in sixteen steps as you read.

## Leave alone

- Bar sizes are in `vw`, so syllables are fitted once per layout. A fixed font size on a bar breaks the fit.
- The bottom-right corner (about 240×48px) is reserved for a site-wide control.
- Playback, the vowel key and phone layout pick up new bars by themselves.
