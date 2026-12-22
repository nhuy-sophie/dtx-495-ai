---
description: Run the full newsroom pipeline on a story topic
---

Run the newsroom on this story: $ARGUMENTS

1. Use the @reporter subagent to write a draft from the sources folder
2. Use the @fact-checker subagent to check the draft. Save its report in the drafts folder with -factcheck added to the file name.
3. If anything is Wrong or Unverified, send the report back to @reporter to fix, then fact-check again. Stop after two rounds.
4. Load the headline-rules skill and write three headline options
5. Stop. Show me the final draft, the fact-check summary, and the headlines. Ask the editor-in-chief to approve with /approve. Do not publish anything.
