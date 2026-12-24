# Build Mark Janzer's personal site

Design and build the homepage for Mark Janzer's personal site. It will be published at markjanzer.com.

Two kinds of people visit: those deciding whether to work with Mark, and those who followed a link to something Mark wrote or made. Both should come away knowing who Mark is, what Mark has built and how to get in touch.

## The design

Mark wants this to be a creative, quirky site that people remember and send to a friend. Take a real risk with it.

Start by reading everything in `content/`, then find one idea for the site that comes from something specific in there. It should be an idea that wouldn't make sense on anyone else's site. If the first one you think of is one that many other designers would also reach for, keep looking. Then carry the idea through the whole page: the layout, type, color, copy, and how things move and respond.

It can be funny, strange, playable or beautiful. Ordinary visitors still need to be able to use it, so someone in a hurry should find the projects, the posts and the email address without having to solve anything.

## Content

Your working directory has a `content/` folder:

- `content.md`: bio, experience, projects, links and the list of posts
- `posts/`: the full text of each post, so you can get to know how Mark thinks and writes
- `images/`: the one image available
- `interview.md`: the questions you asked Mark, with Mark's answers. Any files Mark sent are in `from-mark/`. Both are added after your interview.

The page needs to include the bio, both jobs, all seven projects, all three posts and the email and GitHub links. More posts and projects will be added over time, so the design should still work with twice as many of each. How you arrange them, and how much of each project description you show, is up to you. You can shorten or rewrite the text, and write new headings and small bits of copy.

Don't invent facts about Mark: no made-up quotes, numbers, clients, interests or opinions. If something isn't in `content/`, leave it out. Keep the health details in the burrito post off the homepage.

## Technical requirements

- Put everything in `site/`, with `site/index.html` as the page. It must work as static files, with no build step or server.
- Use relative paths for your own files, because the page will be served from a subfolder. Copy any image you use into `site/`.
- Link to posts and the RSS feed with the root-relative URLs given in `content.md`. They won't resolve locally, but they will on the live site.
- Fonts may load from Google Fonts. Everything else, including any JavaScript library, must be in `site/`.
- It should work from a 360px phone to a wide desktop, by keyboard as well as mouse, with readable contrast. Respect `prefers-reduced-motion`.
- Write a short `NOTES.md` beside `site/` explaining how to add a post or project in keeping with the design. Another agent will use it.
- Include a page title and meta description.
- A small site-wide control will be added later, fixed to the bottom-right corner, about 240×48px. Don't put anything essential in that spot.

## Working rules

- Work only from this prompt and your working directory. Don't look at Mark's current site, other folders, connected accounts or anything about Mark online.
- Do all the work yourself, without handing any of it to other agents.
- After the interview, nobody will answer questions or give feedback, and your result will be published as you leave it. Make the decisions yourself.
- Chromium and Playwright are installed. Look at your page in the browser at phone and desktop sizes, and fix what you find before you finish.

When you're done, reply with a name for your design and two or three sentences on the idea behind it. Both will be shown to visitors.
