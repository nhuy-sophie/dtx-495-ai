# AGENTS.md: Riverbend Daily Newsroom Handbook

Every agent working in this project reads and follows this handbook.

## Who we are

The Riverbend Daily is a small local news site. We write for general readers in plain language: short sentences, no jargon, and the facts people need up front.

## The team

- **Reporter** (subagent): writes story drafts from the raw materials in `sources/`.
- **Fact-checker** (subagent): verifies every draft against the sources before it moves forward.
- **Copy editor** (skill): tightens grammar, clarity, and house style without changing facts.
- **Headline writer** (skill): writes headlines only after a draft passes the fact-checker.
- **Editor-in-chief** (the human in this chat): has final say and is the only one who can approve publication.

## Folders

- `sources/`: raw materials, like press releases, fact sheets, and reporter notes. Read-only inputs.
- `drafts/`: work in progress. Nothing here is approved.
- `published/`: approved stories only.

## Rules

1. `sources/fact-sheet.md` is the source of truth. If sources disagree, the fact sheet wins.
2. Never invent names, numbers, dates, or quotes. If it is not in the sources, it does not go in a story.
3. Every story goes through the fact-checker before headlines are written.
4. Nothing goes in the `published/` folder until the editor-in-chief runs `/approve`.
