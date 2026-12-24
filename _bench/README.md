# The homepage, built by four models

Four Claude models each built the homepage twice, once from each of two prompts, with the same content and one try each time. The results are in `v/`, and visitors can switch between them.

- `prompts/bold.md`: asks for a creative, quirky site. The results are `v/fable`, `v/opus`, `v/sonnet` and `v/haiku`.
- `prompts/neutral.md`: leaves the direction up to the model, and is otherwise the same. The results end in `-neutral`.
- `prompts/posts.md`: the follow-up that asked each model to design a post page to match its homepage.
- `content/`: everything they had to work from.
- `results/`: each model's description of its design, and its notes on adding posts and projects.
- `round-2/`: instructions for a later round where each model interviews Mark first.

The only edits since the models finished are:

- a script tag for the switcher in each page
- in the other seven, links to posts now open the post in that version's design
- in the default page (`v/opus-neutral`), a canonical link, plus links to the About and Projects pages

The switcher and the list of versions are in `assets/versions.js`. The default version is set in `index.html`.
