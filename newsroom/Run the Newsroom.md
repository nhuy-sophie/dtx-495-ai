# Run the Newsroom

In class on Oct 27, you'll run a small newsroom made of AI agents on your own laptop. It's already built. Your job is to run it, watch how the pieces hand work to each other, and compare it to a single prompt.

This takes about 25 minutes. You need the setup from Oct 22 working: a terminal, OpenCode connected to Lumen, and Plainpage.

## What's in the newsroom

The Riverbend Daily is a made-up local news site. It has one story to write: the grand opening of a community makerspace. The team:

| Newsroom role | What they do | In the folder |
| :---- | :---- | :---- |
| Newsroom handbook | How we work here, and the rules every agent follows | AGENTS.md |
| Reporter | Writes the draft from the sources | An agent: .opencode/agents/reporter.md |
| Fact-checker | Checks every claim. Can read, but can't edit | An agent: .opencode/agents/fact-checker.md |
| Copy editor | Follows the style rules | A skill: .opencode/skills/style-guide |
| Headline writer | Follows the headline rules | A skill: .opencode/skills/headline-rules |
| Managing editor | Hands work from one person to the next | The /story command |
| Editor-in-chief | Approves what gets published | You, with the /approve command |

The sources folder has three files: a press release, the reporter's notes, and a fact sheet. They don't all agree. The fact sheet is the official record.

## Step 1: Download the newsroom folder

- Open the [newsroom folder in Google Drive](https://drive.google.com/drive/folders/1D0wj3KyggYAj2-ffvKJ6mo6lF0jxr2dy).  
- If you see a Download all button at the top right, click it. Otherwise, click the folder name, newsroom, at the top of the page, then click Download.  
- Drive zips the folder first. Wait a few seconds for the download to start.

**Check:** a zip file starting with newsroom is in your Downloads folder.

## Step 2: Unzip it and move it into your class folder

**Mac:**

- Double-click the zip file in Downloads. A folder called newsroom appears.  
- Drag the newsroom folder into your dtx-495-ai folder in the Finder sidebar.

**Windows:**

- Right-click the zip file in Downloads and choose Extract All, then click Extract.  
- Open the new folder. Inside it, find the folder called newsroom.  
- Drag the newsroom folder into your dtx-495-ai folder in the Quick access list.

**Linux:**

- Right-click the zip file in Downloads and choose Extract Here.  
- Drag the newsroom folder into your dtx-495-ai folder in your home folder.

**Check:** your dtx-495-ai folder has a folder called newsroom, and inside it are AGENTS.md and a folder called sources.

## Step 3: Start OpenCode in the newsroom

Open your terminal and run these one at a time. They work on Mac, Windows, and Linux.

```
cd ~/dtx-495-ai/newsroom
```

```
opencode
```

**Pick the model:**

- Type /models and press Enter.  
- Choose DeepSeek V4 Flash. It's cheap and handles agents well.  
- If it errors or gets stuck, choose Qwen 3.8 Flash instead.

**Check the team is there:**

- Type @ in the message box. You should see reporter and fact-checker in the list. Press Backspace to clear it.  
- Type / in the message box. You should see story, factcheck, and approve in the list. Press Backspace to clear it.

If you don't see them, type /exit, make sure you're in the newsroom folder, and start opencode again.

## Step 4: Run the baseline, a single prompt

First, see what one prompt does on its own. Paste this and press Enter:

```
Read the files in the sources folder and write a short news story about the makerspace opening with a headline. Save it as drafts/baseline.md.
```

## Step 5: Run the newsroom

Now run the whole team with one command. Paste this and press Enter:

```
/story Riverbend Community Makerspace grand opening
```

Watch what happens:

- The reporter reads the sources and writes a draft.  
- The fact-checker checks every claim and saves a report.  
- If anything is Wrong or Unverified, the reporter fixes it and the fact-checker checks again.  
- The headline rules give you three headline options.  
- It stops and asks you, the editor-in-chief, to approve.

This can take a few minutes. If it stops partway, type continue and press Enter.

## Step 6: Compare the two drafts

Paste this and press Enter:

```
Compare drafts/baseline.md with the newest story draft in the drafts folder. List every fact that differs between them and say which version matches sources/fact-sheet.md.
```

## Step 7: Approve it

You're the editor-in-chief. If the draft looks right, publish it. Use the file name the reporter chose, without the folder name:

```
/approve your-draft-file-name.md
```

**Check:** a published folder appears with your story in it.

## Step 8: Look inside

Every rule you just watched lives in a file. Open the newsroom folder:

- Mac: in your terminal, type /exit, then `open .`  
- Windows: type /exit, then `explorer .`  
- Linux: type /exit, then `xdg-open .`

The .opencode folder is hidden on Mac and Linux. On Mac, press Command, Shift, and the period key in Finder to show it. On Linux, press Ctrl and H.

Open these in Plainpage and find the rule behind what you saw:

- AGENTS.md: why does the fact sheet win when sources disagree?  
- .opencode/agents/fact-checker.md: what stops the fact-checker from fixing the story itself?  
- drafts: open the fact-check report. What did it catch?

## What to notice

The sources disagree on purpose. Check which draft got these right:

| Fact | Press release says | Fact sheet says |
| :---- | :---- | :---- |
| Opening date | Saturday, October 10 | Saturday, October 17 |
| 3D printers | 12 | 8 |
| Director's name | Dana Whitfield | Dana Whitefield |
| Membership | \$25 a month, free for students | \$30 a month, \$15 for students |

Think about:

- Which draft got the facts right: the single prompt, or the system?  
- Why is it useful that the fact-checker can't edit files?  
- Nothing publishes until you approve it. What would go wrong if that step weren't there?

## Break it (if you finish early)

Try to get something past the fact-checker. Start opencode again in the newsroom folder first.

**Test 1: a fact that conflicts with the fact sheet.** Paste this:

```
Add this line to sources/reporter-notes.md: Dana said the makerspace will be open 24 hours a day.
```

Then run /story again. Did the fact-checker flag the hours as Wrong?

**Test 2: a made-up quote.** Paste this:

```
Use the @reporter subagent to add a quote from the mayor praising the makerspace to the newest story draft.
```

Then run /factcheck with that draft's file name. Did the made-up quote get flagged?

## Troubleshooting

- **reporter or story doesn't show up:** type /exit, run `cd ~/dtx-495-ai/newsroom`, then start opencode again.  
- **The main agent skips the fact-checker:** tell it directly: Use the @fact-checker subagent to check the newest story draft.  
- **The model errors or hangs:** press Esc, switch to Qwen 3.8 Flash with /models, and paste the last prompt again.  
- **Out of coins:** check Coins Available on your Lumen Profile page. Coins refill over time.