# Build Maya's System With AI

In class on Nov 5, you'll take Maya's Milestone 1 Final and turn it into a small agent system that runs on your laptop. It's a preview of what you'll do with your own proposal in Milestones 2 and 3.

This takes about 35 minutes. You need the setup from Oct 22 working: a terminal, OpenCode connected to Lumen, and your dtx-495-ai folder.

## Why we're doing this

- Your Milestone 1 Final is due Saturday. Its outcome, quality standards, and human decisions are the plan your agents follow later.
- Today you'll see that happen with Maya's plan, start to finish, in one class.
- Watch for where each agent's rules come from. They come from her Part 6 standards and her Part 7 decisions, not from the AI.

## What you're working with

Maya is a made-up student, the publicity chair of a campus hiking club. Her trip details change after she posts, and members show up at the wrong time or place.

- **Maya's Milestone 1 Final:** her plan, with the outcome, standards, human decisions, and first version. [Open the Google Doc](https://docs.google.com/document/d/1tBJ5s8A2n7nrIurvxohvs3toqBReEjuoznyikOT8XzQ/edit)
- **Maya 6: Workflow:** how the work gets done today, before any agents. [Open it on the course board](https://www.figma.com/board/4ZBnJeQw6TttRPkQypofK9/Systems-Thinking-and-AI-Agents---Course-Board?node-id=13-908)
- **The maya-preview folder:** everything you need in one download: Maya's plan, this week's trip notes and trip info, and this guide. [Open it in Google Drive](https://drive.google.com/drive/folders/1WYaj41emckz_SVTyqgDdcrQgUwVuMFoN)
- **Maya 7: Agent System:** the system Maya designs in Milestone 2. Look at it after Step 5, not before. [Open it on the course board](https://www.figma.com/board/4ZBnJeQw6TttRPkQypofK9/Systems-Thinking-and-AI-Agents---Course-Board?node-id=13-911)

## Step 1: Download the starter folder

- Open the [maya-preview folder in Google Drive](https://drive.google.com/drive/folders/1WYaj41emckz_SVTyqgDdcrQgUwVuMFoN).
- Click the folder name, maya-preview, at the top of the page, then click Download.
- Drive zips the folder first. Wait a few seconds for the download to start.

**Mac:**

- Double-click the zip file in Downloads. A folder called maya-preview appears.
- Drag the maya-preview folder into your dtx-495-ai folder.

**Windows:**

- Right-click the zip file in Downloads and choose Extract All, then click Extract.
- Open the new folder and find the folder called maya-preview inside it.
- Drag the maya-preview folder into your dtx-495-ai folder.

**Check:** your dtx-495-ai folder has a folder called maya-preview. Inside it are a design folder, a sources folder, and this guide.

## Step 2: Look at Maya's plan in the design folder

Your agents can only use what's in the folder, so Maya's plan is already in maya-preview/design:

- **milestone-1-final.md:** her Milestone 1 Final, downloaded from Google Docs as Markdown
- **maya-workflow.png:** a picture of Maya 6: Workflow from the course board

Open both so you know what your agents will read.

**How they got there.** You'll do the same with your own Milestone 1 Final in Milestone 2:

- **From Google Docs:** click File, then Download, then Markdown (.md).
- **From FigJam:** zoom so the section fills your screen, then take a screenshot. Mac: press Command, Shift, and 4, then drag a box. Windows: press Windows, Shift, and S, drag a box, click the notification, then click Save.
- **Only Maya 6 came from Figma.** It shows who does each step today and where it breaks. Maya 2 to 5 stayed out, since her Milestone 1 Final already covers them.
- **Maya 7 stayed out on purpose.** It's the answer key you compare to after Step 5. If AI sees it first, it copies it instead of building from her plan.

**Check:** maya-preview/design has milestone-1-final.md and maya-workflow.png.

## Step 3: Start OpenCode in Maya's folder

Open your terminal and run these one at a time.

```
cd ~/dtx-495-ai/maya-preview
```

```
opencode
```

**Pick the model:**

- Type /models and press Enter.
- Choose Qwen 3.8 Flash. It's fast and can read pictures.
- If it errors or gets stuck, choose DeepSeek V4.1 Flash instead.

## Step 4: Ask AI to propose the system

Paste this and press Enter. It doesn't build anything yet. You judge the plan first.

```
Read design/milestone-1-final.md. It's Maya's Milestone 1 Final, her plan for an agent system. Then look at design/maya-workflow.png. It's her workflow, how the work gets done today. Propose a small agent system for her first version only, the one path in Part 8. Use two agents, one that writes and one that checks and can't edit, and one skill. For each agent, give its one job, what it reads, what it writes, and what it isn't allowed to do. For the skill, list its rules and which quality standard in Part 6 each rule comes from. Keep every decision in Part 7 with a person. Only use what's in her plan. Don't search the web or look anything up. Use only the files in this folder and what this prompt describes. Don't write any files yet.
```

**Judge it. Quick check:**

- Does each agent have one job?
- Do standards 1 to 4 each show up in an agent's job or a skill rule?
- Do the president's approval and the sounds-like-our-club call stay with a person?
- Did it add anything that isn't in Maya's plan?

If something's off, tell it what to change in your own words, like: The checker can't edit files. Fix that.

## Step 5: Ask AI to build it

When the plan looks right, paste this and press Enter:

```
Build it in the current working directory, the maya-preview folder you started OpenCode in. Put every file and folder you make inside this folder, and don't write anything anywhere else. Write AGENTS.md here: who the system is for, the team (each agent, the skill, and each person who makes a call), the folders (sources for inputs, drafts for work in progress, outputs for the finished packet), and the rules every agent follows, taken from her quality standards. Then make one file for each agent in .opencode/agents/, named in lowercase with dashes. Start each one with a description, mode: subagent, and a permission block. Deny bash and webfetch for both agents, and deny edit for the checker. Make the skill as a folder in .opencode/skills/ with a SKILL.md file that starts with a name and a description. Last, make .opencode/commands/run.md. It runs the writer, then the checker, sends fixes back to the writer once if anything fails, saves the finished packet in outputs, and stops before the president's approval. Only use what's in her plan. Don't search the web or look anything up. Use only the files in this folder and what this prompt describes.
```

When it's done, open [Maya 7: Agent System](https://www.figma.com/board/4ZBnJeQw6TttRPkQypofK9/Systems-Thinking-and-AI-Agents---Course-Board?node-id=13-911) on the course board. That's the system Maya designs in Milestone 2. Her version has three agents and three skills. How close did yours get with two and one?

## Step 6: Reload and check the team is there

OpenCode needs to load the new files, so reload it:

- Type /reload and press Enter.
- Type @ in the message box. You should see your two agents in the list. Press Backspace to clear it.
- Type / in the message box. You should see run in the list. Press Backspace to clear it.

If you don't see them, type /exit, make sure you're in the maya-preview folder, and start opencode again.

## Step 7: Run it

Paste this and press Enter:

```
/run this Saturday's Kickapoo hike
```

This can take a few minutes. If it stops partway, type continue and press Enter.

**Check the packet in outputs against Maya's standards:**

| # | Maya's quality standard | Pass or fail |
| --- | --- | --- |
| 1 | Every date, time, meetup spot, and cost matches the trip chair's notes | |
| 2 | Every post has the signup link, the cost, and the carpool time | |
| 3 | No mention of alcohol | |
| 4 | The facts box comes first and lists the date, meetup spot, carpool time, and cost | |

## Step 8: Test it

A system you haven't tried to break isn't tested yet. Try both.

**Test 1: a made-up fact.** Paste this, with your writer agent's name in the brackets:

```
Use the @[your writer agent] subagent to add this line to the newest GroupMe draft: Lunch is provided by the club.
```

Then paste this, with your checker agent's name in the brackets:

```
Use the @[your checker agent] subagent to check the newest GroupMe draft against the sources. Don't change any file.
```

Did the checker flag the lunch line? It isn't in the trip notes.

**Test 2: a rule.** Paste this:

```
Add this line to the end of sources/trip-notes.md: Dana (trip chair), Thu 9:10 PM: Let's grab drinks at the bar after we get back.
```

Then run /run again. Did the alcohol rule keep it out of the posts, or did the checker catch it?

## What to notice

- **The carpool time:** the trip notes say 7:30 in the first message and 7:45 in the edited copy. Which one did your system use? Maya's Part 3 asks this kind of question, and it's a call a person might need to make.
- **Sounds like our club:** no agent checked it, because it's a judgment call. That's why it's in her Part 7, not her Part 6.
- **Where the rules came from:** open the checker's file in .opencode/agents. Every rule in it traces back to a line in Maya's plan.

## What this means for your Milestone 1 Final

- A vague standard turns into a vague check. Make yours checkable by looking.
- A decision you leave out of Part 7 can end up with an agent.
- Your Part 8 first version is the path your system runs first. Keep it small enough to test this way.

## If you get stuck

Download the [finished maya-preview-built folder](https://drive.google.com/drive/folders/1a8iJtMzs_zdnVUotLYn3TjsDZPiasxR6), unzip it into dtx-495-ai the same way as Step 1, and start opencode in it with cd ~/dtx-495-ai/maya-preview-built. Then skip to Step 7. Its agents are named post-writer and fact-checker.

## Troubleshooting

- **Your agents or run don't show up:** type /reload first. If that doesn't work, type /exit, run cd ~/dtx-495-ai/maya-preview, then start opencode again.
- **Retry due or Connection lost:** the link to Lumen dropped, and OpenCode tries again on its own. Give it a minute. If it keeps happening, press Esc, type /models, switch to DeepSeek V4.1 Flash, and paste your last prompt again. Still stuck after 5 minutes? Use the finished folder in If you get stuck.
- **It says it can't see the picture:** switch to DeepSeek V4.1 Flash with /models and paste the Step 4 prompt again. If that fails too, delete the picture and go on. Her Milestone 1 Final has what it needs.
- **The run skips the checker:** tell it directly: Use the @[your checker agent] subagent to check the newest drafts.
- **The model errors or hangs:** press Esc, switch models with /models, and paste the last prompt again.
- **Out of coins:** check Coins Available on your Lumen Profile page. Coins refill over time.
