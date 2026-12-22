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
| 1 | Every input row appears in the output with exactly one flag and a specific reason. For yellow and red, the reason names every check that triggered it and the exact value, like “\$/SF \$250.25 (rule: within 1% of price ÷ size, expected \$243.00)”. It cites the correct rule and expected value from the settings. | comp-screener (comp-checks); comp-auditor (comp-audit) double-checks |
| 2 | 100% of planted bad rows (partial stake, \$/unit mixed with \$/SF, \$/SF mismatches of 1% or more) are flagged red. 0% of planted bad rows are green or yellow. | comp-screener, skill comp-checks, settings file; comp-auditor reports misses |
| 3 | The system never fills in, removes or changes any value, even by one character. Every blank or mismatch in the input is still a blank or mismatch in the output, and that row is flagged yellow at least. | comp-screener, skill comp-checks; comp-auditor confirms |
| 4 | A comp with any required field blank, including Source, is never green. | comp-screener, skill comp-checks; comp-auditor confirms |
| 5 | The output keeps all original columns unchanged, shows the settings used and the run date, and reports its own version. | comp-screener (writes columns and footer); comp-auditor confirms |

## Part 2: Agent cards

*One card per agent. Copy the table for each one. Each agent has one job. If you need the word and to describe it, it might be two agents.*

### Agent 1: comp-screener

|  |  |
| :---- | :---- |
| **Does the job of** | The analyst's first-pass screening of each candidate comp |
| **Its one job** | Give each comp in the CSV one flag and a reason |
| **Inputs** | sales-comps.csv and settings.yaml, from the analyst |
| **Output** | screened-comps.csv (with footer), handed to comp-auditor and the analyst |
| **Allowed to** | **Allowed:** read sales-comps.csv and settings.yaml; write screened-comps.csv.  **Not allowed:** edit sales-comps.csv or settings.yaml, search the web, run commands, contact anyone, fill in or change any value, decide if a comp is usable, or check its own flags (comp-auditor does that). |
| **Standards it helps meet** | 1, 2, 3, 4, 5 |
| **Skills it uses** | comp-checks |

### Agent 2: comp-auditor

|  |  |
| :---- | :---- |
| **Does the job of** | A second reviewer who rechecks the screened sheet before the analyst relies on it |
| **Its one job** | List every problem found in screened-comps.csv |
| **Inputs** | screened-comps.csv (from comp-screener), sales-comps.csv and settings.yaml (from the analyst) |
| **Output** | audit-report.md, a list of problems by row (or "No problems found"), handed to the analyst |
| **Allowed to** | **Allowed:** read screened-comps.csv, sales-comps.csv, settings.yaml; write audit-report.md only.  **Not allowed:** edit or overwrite screened-comps.csv, change any flag or value, edit sources, search the web, run commands, or contact anyone. It reports; it never fixes. |
| **Standards it helps meet** | 1, 2, 3, 4, 5 (checks them) |
| **Skills it uses** | comp-audit |

##  Part 3: Skills

*One table for each skill named on your agent cards. A skill is a method an agent follows the same way every time. Every rule needs a source: a research log entry, a handbook or rule you found, or a real source. Copy the table for each skill.*

### Skill 1: comp-checks

|  |  |
| :---- | :---- |
| **Used by** | comp-screener |
| **What it's for** | Giving each comp a flag and a reason from the written rules, with thresholds read from settings.yaml  |
| **The steps or rules** | **Flag assignment** Red if any: stake is not 100%; size type is not SF; \$/SF differs from price ÷ size by 1% or more; price, size or \$/SF is zero or negative.  Yellow if any: a required field (Source, Date, Address, Price, Size, \$/SF, Stake) is blank or isn't a number where one is expected; the row is a portfolio sale; \$/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future.  Green only if no red or yellow rule applies. Each row gets one flag, the worst one that applies.   **Red reasons** include the rule that failed, the exact wrong value, and the expected value.  **Yellow reasons** include the rule that failed, the exact flagged value, and why it's a problem. If several rules failed, report all reasons for the worst color.  **Columns:** all original input columns unchanged, plus Flag and Reason.  **Footer:** settings file and version, run date and time, comp-checks version, and confirmation that no input values were changed. |
| **Where the know-how came from** | Rule 1: Research logs \#1, \#3 (IAAO), \#4 (Valuing Real Estate ch. 26), \#5, \#6; Brian's and Meina's feedback. Date rule (more than 1 year old): Fannie Mae Selling Guide B4-1.3-08 (comps should have closed within the last 12 months) and IAAO Standard on Ratio Studies §4.4 (sales period ideally no more than one year). Outlier rule (1.5× and 0.6× the median): my own screening line. IAAO says to identify outliers, scrutinize them, and only then trim, which is why mine go to yellow for the analyst to review instead of being removed. I found no published multiple, so I'll test the line against my planted rows in Milestone 4\. \$/SF match rule (1%): my own rounding allowance. A reported \$/SF should equal price ÷ size apart from rounding, and I found no published tolerance.  Rule 2: Standard 1; Brandon's red-comps question.  Rule 3: Standard 1; Danny's feedback. Rule 4: Research log \#6; Standard 3\.  Rule 5: Standards 3 and 5; research log \#6. |

### Skill 2: comp-audit 

|  |  |
| :---- | :---- |
| **Used by** | comp-auditor |
| **What it's for** | Checking the screened sheet for wrong flags, missing rows and changed values, and reporting what it finds |
| **The steps or rules** | **1\.** Confirm each comp has exactly one Flag value.  **2\.** Confirm each Red or Yellow comp has a Reason, and every value quoted in it matches the comp's row.  **3\.** Re-run a subset of the flag rules on each comp: Price, Size and \$/SF \> 0; \$/SF \= Price ÷ Size within 1%; stake is 100% and all required fields are present on Green rows. If the result differs from the Flag, write "Possible wrong flag: row N, screener says X, recheck says Y" in the report. Never change the flag.  **4\.** Confirm the output has the same number of rows as sales-comps.csv and every original column is identical to the input.  **5\.** Confirm the footer has the settings file and version, run date and time, comp-checks version, and the no-changes confirmation. The report ends with "No files other than audit-report.md were changed." |
| **Where the know-how came from** | **Rule 1:** Standard 1\.  **Rule 2:** Standard 1; Brian's feedback.  **Rule 3:** Standards 2 and 4; research log \#4; Nov 17 class rule that a checker only reports and never edits; Brandon's Milestone 2 feedback.  **Rule 4:** Standards 3 and 5\.  **Rule 5:** Standard 5; research log \#6. |

## Part 4: Sources

*The files your system reads. One row per source. Start from the Inputs and Sources section of your course board.*

| Source | What's in it | Read by | How it gets into my project folder | Do I have it? |
| :---- | :---- | :---- | :---- | :---- |
| sales-comps.csv | About 25 industrial sales comps with a Source column, laid out like a real database export. Clean rows plus planted problems: partial stake, \$/unit mixed with \$/SF, \$/SF that doesn’t reconcile, blank fields, missing Source, old dates, portfolio sales, and \$/SF outliers. | comp-screener | I lay it out in Excel, export it as a CSV, and put it in the sources folder. | Not yet. I’ll make it before building. |
| settings.yaml | A template of the check rules with default thresholds already filled in: required fields, stake 100%, size type SF, 1% \$/SF tolerance, date no older than 1 year, outliers above 1.5× or below 0.6× the list median. Before each run the analyst adjusts only what the assignment needs. | comp-screener | I type the template once and save it in the sources folder. The analyst edits a copy for each run. | Not yet. |
| screened-comps.csv | The screener's output: every original column plus Flag and Reason, and a footer | comp-auditor | Written by comp-screener into the outputs folder on each run | Created when the screener runs |

## Part 5: My course board

*Paste the view link to your course board. Your system map is in section 7\. Test the link in a private browser window.*

**Board link:** [https\://www\.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1\&p=f\&t=g6LTDAZvx0I8g32g-0](https://www.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1&p=f&t=g6LTDAZvx0I8g32g-0)

**My biggest open question:** *One thing about your design you're least sure of*