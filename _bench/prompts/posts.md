# Design the post page for your site

The homepage you designed for Mark is live, as one of eight versions visitors can switch between. Mark liked it, and wants people who open a post from your homepage to stay in your design. Your job is to design the page a post is read on.

This is a new task, so the earlier limit on folders and the `site/` output no longer apply. Work in the copy of Mark's Jekyll repo named in the message that sent you here. Your homepage is in `v/ID/`, where ID is the version name in that message.

## What to make

- `_layouts/v-ID.html`: the layout for every post in your version. There's a plain working one there now. Keep the way it finds the post, the shared head include, the link home and the `versions.js` script, and redesign everything else.
- Any CSS, JavaScript or images it needs, in `v/ID/`. You can reuse your homepage's files, or add new ones such as `v/ID/post.css`. Use root-relative paths, such as `/v/ID/post.css`, because posts sit in deeper folders.

## What matters

- The page should clearly belong with your homepage and carry its idea as far as helps the reader. People come here to read a whole essay, often on a phone and often straight from a link, so comfortable reading comes first.
- Make it easy to get back to your homepage and on to the other posts.
- One layout serves every post, including ones Mark hasn't written yet. Anything on the page has to come from the post itself or suit any post, so don't write copy about particular posts.
- Show Mark's text in full and exactly as written. Don't add words that could be taken for Mark's.
- The current posts use headings, bold, italics, lists, links and horizontal rules. Style code blocks, blockquotes, images and tables too.
- The switcher sits in the bottom-right corner, about 240×48px. Keep that spot clear at the end of the page.
- It should work from a 360px phone to a wide desktop, by keyboard as well as mouse, with readable contrast. Respect `prefers-reduced-motion`.

## Leave alone

Your homepage's design and text, the other versions, the posts, and everything outside the files named above. If your homepage's shared files need a change for the post page to work, make sure the homepage still looks and behaves the same.

GitHub Pages builds the site, so don't add plugins or a build step.

## Before you finish

Build the site with the command in the message, serve the output locally, and look at all three posts at phone and desktop sizes, next to your homepage. Fix what you find. Don't commit or push, and do the work yourself, without other agents. Nobody will give feedback, and the page will be published as you leave it.

Then update your notes on adding posts, in `_bench/results/ID/NOTES.md`, if anything there has changed. Reply with the files you changed and one or two sentences on how the design carries over.
