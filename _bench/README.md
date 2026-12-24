# The homepage, built by four models

Four Claude models each got the same prompt and content, and one try at building the homepage. The results are in `v/`, and visitors can switch between them.

- `prompts/bold.md`: the prompt they were given. `prompts/neutral.md` hasn't been used yet.
- `content/`: everything they had to work from.
- `results/`: each model's description of its design, and its notes on adding posts and projects.
- `round-2/`: instructions for a later round where each model interviews Mark first.

The only edits since the models finished are a script tag for the switcher in each page, and a canonical link in Fable's.

The switcher and the list of versions are in `assets/versions.js`. The default version is set in `index.html`.
