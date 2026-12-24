---
title: "LoL Champ Recommender"
thumbnail: "/assets/images/projects/project1/thumbnail.jpg"
technologies: ["Go", "Wails", "PostgreSQL", "Python", "OpenAI API", "Riot Games API"]
github_url: ""
live_url: ""
status: "In progress"
archive: false
---

LoL Champ Recommender is a Windows app that follows the draft in a League of Legends game and recommends the best champion to pick, given the allies and enemies chosen so far. It takes item win rates and team composition into account, and I've been studying which items work better together than apart. An AI coach then suggests how to build and how to play the game out.

The app is written in Go with Wails, which is like a Go version of Electron. The data comes from a crawler I wrote for the Riot API. It's in active development, and for now it's just for my own use.
