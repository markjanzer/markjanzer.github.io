# markjanzer.github.io
Personal Site

## Development
Run with `bundle exec jekyll serve`

## Adding a post or project
- **Post:** add `_posts/YYYY-MM-DD-title.md` with `layout: post`, `title` and `date`. The homepage list is written by hand, so add the post there too. Then run `_scripts/version-posts`, which gives the post a page in each of the other versions in `v/`, and add it to their homepages.
- **Project:** add a numbered file to `_projects/`. The numbers set the order. `status` (such as "In progress") and `live_label` (the button text) are optional.

Panel colors are picked automatically. To choose one, set `color` to `blue`, `green`, `yellow`, `lilac` or `coral`.

These pages are styled by `assets/main.scss`, which shares its look with the homepage in `v/opus-neutral/` but not its files.

## Deployment
Deploy by pushing to main.

## License
MIT
