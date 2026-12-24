# Mark Janzer: site content

Everything here is true and approved for the site. Anything not here is unknown.

## Basics

- Name: Mark Janzer
- Location: San Francisco
- Email: hello@markjanzer.com
- GitHub: https://github.com/markjanzer
- Site: https://markjanzer.com
- RSS: /feed.xml

## Bio

I’m a full-stack software engineer with a strong product sense and a bias toward action. I’ve worked as a founding engineer and helped grow early-stage startups, building scalable, user-focused systems from the ground up.

I’m based in San Francisco and focused on building my own products. I’d love to hear from you if you want to use one, share an interest, or have thoughts on something I’ve written.

## Experience

**Monograph — Founding/Staff Engineer**

*Nov 2019 – Oct 2023 · San Francisco / Remote*

First engineer at Monograph, helping grow the company from zero to $5M ARR and a Series B raise. Wrote most of the early code (Rails, React, Next.js, Postgres), scaled the eng team from 1 to 25, and worked closely with leadership on architecture, hiring, and high-stakes technical decisions.

**Dixon & Moe — Software Engineer**

*Jun 2016 – Nov 2019 · San Francisco*

Built custom CMS tools for clients like MIT Media Lab and Zahner (Rails, React). Also contributed to the first version of Monograph's website builder for architecture firms.

## Projects

Five projects are marked as featured. Give those the most room, and keep the others smaller.

### Chess Ascent

- Featured
- Technologies: Vue 3, TypeScript, Fastify, tRPC, PostgreSQL, Prisma, better-auth, FSRS, Glicko-2, Tailwind CSS
- Website: https://chessascent.com
- Image: `images/chess-ascent.jpg` (2260×1702 screenshot of the dashboard)

Chess Ascent is a personalized chess training app that helps players learn from their mistakes through spaced repetition. When users solve puzzles matched to their skill level and fail, those positions are automatically saved for review using scientifically-optimized intervals. The app calibrates to each player's strength using the Glicko-2 rating system—the same algorithm Lichess uses—and sources puzzles from their open database of 5.6 million positions, filtered down to 1.8 million high-quality puzzles.

This project combines many of my interests, chess, ranking, and spaced repetition, building on my experience from Tidebook and LolProElo. The full-stack TypeScript monorepo with tRPC provides end-to-end type safety from database to UI, and the Vue 3 frontend integrates a chess board library for interactive puzzle solving.

### ChessTape

- Featured
- Technologies: Python, OpenCV, computer vision
- Website: https://chesstape.com
- Status: in progress, with a waitlist open at chesstape.com. It is a separate product from Chess Ascent.

ChessTape turns a video of an over-the-board chess game into the game's moves. You record the game on a phone, and a computer vision model reads the board and gives you the PGN, so you can replay, share and analyze the game afterwards.

### LoL Pro Elo

- Featured
- Technologies: Rails, React, PostgreSQL, Chart.js, Sidekiq, TailwindCSS
- Website: https://www.lolproelo.com/
- Status: launched and working

LoLProElo is a web application that visualizes the evolving strength of professional League of Legends teams across major regions. Inspired by FiveThirtyEight’s Elo-based sports rankings, the site pulls match data from public APIs and applies a Elo algorithm to track team performance over time. Users can explore historical Elo trends, compare teams across seasons, and see insights for specific seasons.

The project’s biggest challenges lay in data engineering: sourcing reliable match data, normalizing formats across regions and seasons, and building a system that updates automatically based on the latest results. While implementing the Elo model itself was relatively straightforward, designing a maintainable pipeline for continuous updates and clean data storage required significant iteration. Ultimately, LoLProElo reflects a blend of statistical modeling, automation, and a passion for esports analytics.

### LoL Champ Recommender

- Featured
- Technologies: Go, Wails, PostgreSQL, Python, OpenAI API, Riot Games API
- Status: in active development. I use it myself; there's no public release, and the code is private.

LoL Champ Recommender is a Windows app that follows the draft in a League of Legends game and recommends the best champion to pick, given the allies and enemies chosen so far. It takes item win rates and team composition into account, and I've been studying which items work better together than apart. An AI coach then suggests how to build and how to play the game out.

The app is written in Go with Wails, which is like a Go version of Electron. The data comes from a crawler I wrote for the Riot API.

### The Linear Isomorphic Keyboard

- Featured
- Technologies: Rails, Turbo, Stimulus, PostgreSQL, TailwindCSS
- Website: https://www.likybd.com/

The Linear Isomorphic Keyboard is a personal project at the intersection of music, design, and software. It explores a simplified take on the piano keyboard—reimagining the layout to reduce complexity and potentially make learning and playing more intuitive. To test the concept, I built a physical prototype using 3D-printed components and repurposed parts from another keyboard. I’ve been practicing on both this alternate layout and a traditional keyboard to see how they compare.

The site itself is built with Rails with Turbo and Stimulus, and includes a lightweight backend to support logging and reviewing practice sessions. I set up basic CRUD functionality so I could easily track my progress and experiment with different practice strategies. It’s part journal, part prototype companion—and a way for me to learn by doing, both in music and in code.

### Tidebook

- Technologies: Golang, HTMX, PostgreSQL, TailwindCSS

Tidebook is a lightweight, spaced repetition flashcard app built for the web, inspired by Anki and my desire to actually retain what LLMs were teaching me. Designed to help reinforce programming syntax and problem-solving strategies, it features a simple interface, category tagging, and a rating system that controls how far in the future cards are scheduled. At its core is a Go implementation of [the Free Spaced Repetition Scheduler algorithm](https://github.com/open-spaced-repetition/fsrs4anki), which I built from scratch to power the review logic.

This was my first full web app in Go and an exploration of HTMX and server-first development. Although HTMX played a smaller role than expected, it helped me embrace a fast, frontend-light approach similar to Rails' Hotwire. Without the opinionated structure of Rails, the biggest challenge was designing the architecture and flow of the app from scratch—routing, templating, and state management all required more manual decisions. Tidebook runs locally for now with a shared database and no auth, but I'm considering open-sourcing it or building on it further, especially with ideas for deeper LLM integration.

### Rap Analysis

- Technologies: Rails, JQuery
- GitHub: https://github.com/markjanzer/rap-analysis
- Status: archived

The Rap Analysis Project (RAP) is a web-based tool I built in college as part of a research grant exploring the musical structure of rap lyrics and how they’ve evolved over time. I developed a custom notation system to visually represent the rhythm, rhyme, and accents within a verse—using spacing to show timing, bold text for emphasis, and color to highlight rhyme schemes. Inspired by existing rhyming notations, this approach aimed to make the musicality of rap more accessible for analysis and appreciation. The app itself provides an interface for manually transcribing verses into this format. I presented this work at a musicology conference in Oregon, showcasing how structured lyric notation can offer insight into the craft of rap across different artists and eras.

While the code isn't great to say the least the project remains one I’m proud of and interested in due to the nature of the work. If I were to revisit it, I’d rewrite the app with a modern stack and explore two new directions: static analysis of lyrics (to quantify an artist’s techniques over time), and machine learning models for automatic transcription directly from audio. With advancements in AI, it's now much more feasible to imagine a system that can detect flow, rhyme, and rhythm programmatically—bringing this kind of analysis to a wider audience.

## Writing

Full text is in `posts/`. Link to these URLs, which already exist on the site.

- 2026-05-06: [Scaling the model isn't enough: A lesson from chess engines](/2026/05/06/scaling-the-model-isnt-enough.html)
- 2026-03-06: [You're A Terrible Game Designer](/2026/03/06/youre-a-terrible-game-designer.html)
- 2026-02-19: [Don't change your life over a burrito](/2026/02/19/dont-change-your-life-over-a-burrito.html)
