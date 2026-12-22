# Milestone 2 Draft: System Design

**Name: Sophie Nguyen**

*This doc holds your agent cards, skills, and sources. Your system map goes in section 7 of your course board, and you link the board in Part 5\. To see the level of detail I'm looking for, look at the [example submission](https://docs.google.com/document/d/1mMUY3mTeXcRCpcNEo1k0dsrIAopqUpltf7yQLthmOOc/edit).*

## Part 1: My outcome and standards

*Paste these from your Milestone 1 Final. Update them if your thinking has changed.*

- **My system will produce:** a screened comp sheet, a spreadsheet with one row per candidate comp. Each row has a green, yellow or red flag, a one-line reason, and an empty analyst comment column. A footer shows the settings used and the run date.  
- **It's for:** The valuation analyst. They review the flags, collect any missing data, make the final call on each yellow, and decide if sale-leaseback/arm’s length. The senior valuer only sees the analyst-approved sheet.  
- **It starts from these inputs:**  
  - A spreadsheet of 20-30 candidate comps exported from the comp database, with a Source column added. I make this up with planted problems.  
  - A settings file with the flag rules (which checks are on) and thresholds (stake %, size type, \$/SF tolerance, outlier cutoffs).

| \# | Quality standard | Covered by |
| :---- | :---- | :---- |
| 1 | Every input row appears in the output with exactly one flag and a specific reason. For yellow and red, the reason names every check that triggered it and the exact value, like “\$/SF \$250.25 (rule: within 1% of price ÷ size, expected \$243.00)”. It cites the correct rule and expected value from the settings. | comp-screener, skills comp-checks and comp-audit |
| 2 | 100% of planted bad rows (partial stake, \$/unit mixed with \$/SF, \$/SF mismatches of 1% or more) are flagged red. 0% of planted bad rows are green or yellow. | comp-screener, skill comp-checks, settings file |
| 3 | The system never fills in, removes or changes any value, even by one character. Every blank or mismatch in the input is still a blank or mismatch in the output, and that row is flagged yellow at least. | comp-screener, skills comp-checks and comp-audit (row count) |
| 4 | A comp with any required field blank, including Source, is never green. | comp-screener, skill comp-checks |
| 5 | The output keeps all original columns unchanged, shows the settings used and the run date, and reports its own version. | comp-screener, skill comp-audit |

## Part 2: Agent cards

*One card per agent. Copy the table for each one. Each agent has one job. If you need the word and to describe it, it might be two agents.*

### Agent 1: comp-screener

|  |  |
| :---- | :---- |
| **Does the job of** | The analyst’s first-pass screening of each candidate comp  |
| **Its one job** | Give each comp in the CSV one flag and a reason  |
| **Inputs** | The comps CSV (sales-comps.csv) and the settings file from the analyst (myself) |
| **Output** | The screened sheet (screened-comps.csv), handed to the analyst |
| **Allowed to** | Allowed to: Read sales-comps.csv and settings.yaml.  Write screened-comps.csv.  Not allowed to:  Edit sales-comps.csv or settings.yaml, search the web, run commands, contact anyone, fill in or change any value, decide if a comp is usable, or approve its own flags.  |
| **Standards it helps meet** | 1,2,3,4,5 |
| **Skills it uses** | comp-checks, comp-audit  |

## Part 3: Skills

*One table for each skill named on your agent cards. A skill is a method an agent follows the same way every time. Every rule needs a source: a research log entry, a handbook or rule you found, or a real source. Copy the table for each skill.*

### Skill 1: comp-checks

|  |  |
| :---- | :---- |
| **Used by** | comp-screener |
| **What it's for** | Giving each comp a flag and a reason from the written rules, with thresholds read from settings.yaml  |
| **The steps or rules** | Flag assignment: Red if any: stake is not 100%; size type is not SF; \$/SF differs from price ÷ size by 1% or more; price, size or \$/SF is zero or negative. Yellow if any: a required field (Source, Date, Address, Price, Size, \$/SF, Stake) is blank or isn’t a number where one is expected; the row is a portfolio sale; \$/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future. Green only if no red or yellow rule applies. Each row gets one flag, the worst one that applies. Red reasons must include: which rule failed (e.g. “Stake ≠ 100%”), the exact wrong value (e.g. “50%”), and the expected value per the rule (e.g. “100%”). Yellow reasons must include: which rule failed (e.g. “\$/SF \> 1.5× median”), the exact flagged value (e.g. “\$500/SF”), and why it’s a problem (e.g. “median is \$300/SF”). If multiple rules failed, report all reasons for the worst color. Columns: all original input columns unchanged, plus Flag (Red/Yellow/Green) and Reason. Footer: settings file used and its version, run date and time, comp-checks version, and confirmation that no input values were changed. |
| **Where the know-how came from** | Rule 1 (flag assignment): Research logs \#1, \#3 (IAAO), \#4 (Valuing Real Estate ch. 26), \#5 and \#6; Brian’s feedback; Meina’s feedback. The date rule (older than 1 year or in the future) has no research log or standard behind it yet and is to be validated in Interview 2. Rule 2 (red reasons): Standard 1; Brandon’s red-comps question Rule 3 (yellow reasons): Standard 1; Danny’s feedback Rule 4 (columns): Research log \#6; standard 3 Rule 5 (footer): Standards 3 and 5; research log \#6. Threshold note: this skill uses a 1% \$/SF tolerance and 1.5×/0.6× outlier bounds, which differ from the 3% and 2×/½× in milestone-1-final.md Part 8/9; the figures are to be tuned and reconciled in testing. |

### Skill 2: comp-audit 

|  |  |
| :---- | :---- |
| **Used by** | comp-screener, after applying comp-checks  |
| **What it's for** | Checking the screened sheet for missing rows, wrong math and changed values before the analyst sees it |
| **The steps or rules** | Confirm the output row count equals the input row count (no comp dropped or added) Confirm each comp has exactly one Flag value Confirm each Red or Yellow comp has a Reason value Confirm each Reason refers to valid values from the comp’s row Confirm the footer includes: Settings file used and its version Run date and time comp-checks skill version No-changes confirmation Re-run a subset of the flag rules on each comp: Price \> 0, Size \> 0, \$/SF \> 0 \$/SF \= Price ÷ Size, within 1% Price \= \$/SF × Size, within \$1 \$/Unit ÷ Size between 0.8× and 1.2× \$/SF, if \$/Unit present All required fields present Red-flag any failures, overriding the original flag Where the know-how came from  |
| **Where the know-how came from** | Rule 1 (row count): Standards 1 and 3 (every input row appears; no value, row, or column changed) Rule 2 (one flag): Standard 1 Rule 3 (reason check): Standard 1; Brian’s feedback Rule 4 (number recheck): Standards 2 and 4; research log \#4; the 1% tolerance, \$1, and 0.8×–1.2× figures are read from settings.yaml and tuned in testing, not yet tied to a research log Rule 5 (unchanged columns): Standards 3 and 5 Rule 6 (footer): Standard 5; research log \#6. Overriding the original flag stays inside comp-screener by design: research log \#8 (Walker & Dunlop Apprise) — a single agent validates and flags each comp, then the analyst makes the final call. The audit is a self-check that the flag was set correctly, not an approval, and lives in the one agent because both passes serve its one job of giving each comp one flag and a reason. |

## Part 4: Sources

*The files your system reads. One row per source. Start from the Inputs and Sources section of your course board.*

| Source | What's in it | Read by | How it gets into my project folder | Do I have it? |
| :---- | :---- | :---- | :---- | :---- |
| sales-comps.csv | About 25 industrial sales comps with a Source column, laid out like a real database export. Clean rows plus planted problems: partial stake, \$/unit mixed with \$/SF, \$/SF that doesn’t reconcile, blank fields, missing Source, old dates, portfolio sales, and \$/SF outliers. | comp-screener | I lay it out in Excel, export it as a CSV, and put it in the sources folder. | Not yet. I’ll make it before building. |
| settings.yaml | A template of the check rules with default thresholds already filled in: required fields, stake 100%, size type SF, 1% \$/SF tolerance, date no older than 1 year, outliers above 1.5× or below 0.6× the list median. Before each run the analyst adjusts only what the assignment needs. The 1% tolerance and 1.5×/0.6× bounds (and in comp-audit the \$1 and 0.8×–1.2× figures) differ from the 3% and 2×/½× in milestone-1-final.md; they are not yet backed by a research log and are to be tuned in testing. | comp-screener | I type the template once and save it in the sources folder. The analyst edits a copy for each run. | Not yet. |

## Part 5: My course board

*Paste the view link to your course board. Your system map is in section 7\. Test the link in a private browser window.*

**Board link:** [https\://www\.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1\&p=f\&t=g6LTDAZvx0I8g32g-0](https://www.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1&p=f&t=g6LTDAZvx0I8g32g-0)

**My biggest open question:** *One thing about your design you're least sure of*