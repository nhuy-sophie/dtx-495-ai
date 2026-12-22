# Milestone 1 Final: Problem and Systems Brief

**Name:**  
*This is your project proposal. Parts 1 to 4 come from your draft, revised. Parts 5 to 9 are new. To see the level of detail I'm looking for, look at the [example submission](https://docs.google.com/document/d/1tBJ5s8A2n7nrIurvxohvs3toqBReEjuoznyikOT8XzQ/edit).*

## Part 1: The problem

*Paste this from your draft, then revise it with what you've learned. 3 to 5 sentences.*

- **Who has the problem:** Junior valuers and analysts who pull and screen sales comps for a valuation, and the senior valuer and reviewer who rely on their comp sheets.   
- **The job they're trying to get done:** Turn a list of 15–30 candidate sales from their company’s database into a screened comp sheet. Each comp gets a green, yellow or red flag and a reason, so the senior valuer can pick the final 3–5.  
- **Where it goes wrong today:** Screening is done by hand under time pressure, and the rules for what to flag aren’t written down. Problem comps slip through, like a partial-stake sale or a \$/unit price mixed in with \$/SF. Often nothing records what was checked or why a comp was kept or dropped. 

## Part 2: Research log

*Type: Conversation, Observation (you watched someone do the work, or did it yourself and wrote down each step), or Source (something people wrote or recorded about doing this work).*

| \# | Type | Who or what | What they said or showed | What I concluded |
| :---- | :---- | :---- | :---- | :---- |
| 1 | Conversation	 | Interview 1, an executive vice president of valuation services at a valuation firm | Verify a deal’s figures (hidden motivations, costs, incentives offered) by talking to the people involved. | Data alone can’t show the full story of a deal. My system can only flag a comp as “needs a human call.” A person decides, so these comps are yellow, not red. |
| 2 | Source | *Sample Appraisal for Educational Purposes: Office, 123 Market Street, Sunbury, PA* (Module 2, Commercial Appraisal), April 2022 | “Through the analysis of sales of verified arm’s-length transactions, market value and price trends are identified.” Each comp lists property rights, conditions of sale and verification. | A finished appraisal checks what I plan to flag: interest conveyed, arm’s length, and a verification source for each comp. |
| 3 | Source | IAAO, *Guide to Real Property Demonstration Appraisal Report Writing: Income Producing Property* (2014) | “Sale information must include the source of the sale’s verification and terms of sale.” | Every comp needs a source. A comp with no Source can never be green. |
| 4 | Source | *Valuing Real Estate*, Chapter 26, Illustration 26.3 | “The simplest standardized measure is the price per square foot… It does not, however, factor in differences on any of the other dimensions.” | \$/SF is a shortcut. My check must test stake and unit basis before trusting it. |
| 5 | Source | IAAO, *Standard on Mass Appraisal of Real Property* (Revised 2025), data collection | Data should have “range and consistency edits… error or warning messages generated in response to invalid or unusual data items.” | Assessors already warn on unusual values, a model for my outlier check. It is about mass appraisal, so only an analogy. |
| 6 | Observation | Me, reading the Green Street sales comps export (686 rows) and noting each column’s behavior | Some rows have a partial stake. Portfolio rows often have a blank price. “Verified?” is “Yes” on every row. There is no field for sale-leaseback or arm’s length. | My made-up file copies this layout. The database’s own verification tells me nothing, so I use a Source column. Sale-leaseback and arm’s-length can’t be checked from the data, so a person decides. |
| 7 | Source | Texas TALCB, “Want to avoid the 12 most common USPAP violations?” | Item 1 is “Select comparable sales using recognized methods and techniques.” It flags missing workfile documentation of the sales and search criteria as a “red flag to auditor,” and “rules of thumb” adjustments without market support. | Reviewers look for a record of what was checked. My output stamps the settings and date. This supports rule-based checks over a weighted score. |
| 8 | Source | Walker & Dunlop, “Introducing Apprise: The modern appraisal” (a vendor page) | Appraisers pull data from many sources, and junior analysts verify it. In that tool the appraiser still validates and confirms each sales comparable and makes the final selection. | The human validating each comp is the standard design. My analyst-approves step matches it. This is a vendor’s description, not independent research. |

## Part 3: What I learned

*Paste this from your draft, then revise it. 1 to 2 sentences each.*

- **What surprised me:** I expected screening to be about checking data fields. Interview 1 said the real check is talking to the people in the deal about motivations, costs and incentives the data may not show.   
- **What changed in my thinking since Assignment 1:** I thought I had a rule list and could score comps. Now my system only checks whether the data is clean, and “green” means “passed data checks,” not “good comp.” I also decided the senior valuer sees only the analyst-approved sheet.   
- **My biggest open question:** Is my line between yellow and red the one analysts actually use? I set red for rows the data itself shows can’t be used as-is (partial stake, wrong unit basis, \$/SF that doesn’t reconcile) and yellow for rows only a person can resolve. I still need to test that with someone who screens comps (Interview 2). I’ll also test it blind: someone who screens comps flags my made-up file without seeing my answer key, and I look closely at every row where their flag differs from mine.

## Part 4: My course board

**Board link:**  
[*https\://www\.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1\&t=n9LRWyo0uQH6zPD3-1*](https://www.figma.com/board/yTxK6K2xdDwXnagobFQXv3/Systems-Thinking-and-AI-Agents---Course-Board--Copy-?node-id=0-1&t=n9LRWyo0uQH6zPD3-1)

## Part 5: The outcome

*One or two sentences each. Name a thing you could hold up and show someone.*

- **My system will produce:** A screened comp sheet, a spreadsheet with one row per candidate comp. Each row has a green, yellow or red flag, a one-line reason and an empty analyst comment column. A footer shows the settings used and the run date.   
- **It's for:** The analyst, for a faster and more consistent first pass, and the senior valuer, who reviews only the approved sheet.   
- **They'll use it to:** The analyst reviews each flag, collects missing data, adds comments and approves. The senior valuer reviews the green comps and the yellow ones with the analyst’s comment. Red comps stay in the file as a record. Each red comp’s reason names the check and the value that triggered it, such as “stake 50% (rule: below 100%)”, so an analyst can reconsider it if the valuation scope changes.  
- **It starts from these inputs:** A CSV of 15–30 made-up candidate sales with a Source column, laid out like a typical sales comps database export. It also takes a settings file listing which checks are on and their thresholds. 

## Part 6: Quality standards

*3 to 5 rules a good result always meets. Each one has to be checkable: two people checking the same result should get the same answer. Judgment calls go in Part 7, not here.*

| \# | The standard | Where it came from | How I'll check it |
| :---- | :---- | :---- | :---- |
| 1 | Every input row appears in the output with exactly one flag (green, yellow or red) and a non-empty reason. | Assignment 1; instructor feedback | Compare row counts, then look for blank flags or reasons. Passes if counts match and nothing is blank. |
| 2 | Every planted bad row in my test file (partial stake, \$/unit mixed with \$/SF, \$/SF that doesn’t reconcile) is flagged red, and no planted bad row is green. | Instructor’s feedback | Compare the output to my answer key. Passes if there are zero false greens. |
| 3 | The system never fills in a missing value. Every blank in the input is still blank in the output, and that row is flagged yellow at least. | Assignment 1 | Compare each blank input cell to the output. Passes if all are still blank and flagged. |
| 4 | A comp with no Source is never green. | IAAO | Filter the output for blank Source. Passes if none is green. |
| 5 | The output keeps the original columns unchanged and shows the settings used and the run date. | Workfile record | Compare original columns to the input and look for the footer. Passes if both match. |

## Part 7: Human decisions

*The calls your system should not make on its own. Look for approvals, sign-offs, and anything someone is held responsible for. Have at least 1\.*

| Decision | Who makes it | Why it stays with a person |
| :---- | :---- | :---- |
| Whether each flag is right, and what to do with each yellow (collect data, comment, or keep red) | Analyst | Only a person can contact the people in the deal, and the analyst is accountable for the comp sheet. |
| Whether a sale is a sale-leaseback or arm’s length | Analyst | The data has no field for either. It takes judgment about the deal’s terms and relationships. |
| Which comps are suitable for this valuation, and the final 3-5 comps | Senior valuer | Picking comps is professional judgment. The valuer signs the report and answers it. |
| What happens when missing data can’t be obtained | Senior valuer, after the analyst notes it | It changes how much weight the comp can carry. |

## Part 8: My first version

*One path through your system, working start to finish. You'll build it in Milestone 3, due Nov 21\.*

- **It takes in:** One CSV of about 25 made-up industrial sales comps with a Source column, plus a settings file.   
- **It produces:** The screened comp sheet from Part 5, as a spreadsheet.   
- **The one path I'll build first:** The CSV and settings file go in. The agent runs the checks (stake below 100%, size type not SF, \$/SF not reconciling within 3%, missing required field, no Source, portfolio, \$/SF outlier) and writes the sheet with flags, reasons and the footer. The analyst reviews it.  
- **Leaving for later, and why:** The tick-box setup screen, because a settings file is enough to prove the checks work. Similarity scoring, because v1 checks valid data, not whether a comp is a good match. Written summaries and the unadjusted grid, because the first job is the flags. Lease comps, because they need different checks. Rerunning all candidates when scope changes, because a single run has to work first.  
- **I'll test it on:** 20–30 made-up comps with an answer key. They have planted problems of each type (including a \$/unit price mixed in, a blank field, a missing source, a portfolio row and an outlier) and some clean rows. The system only ever sees made-up data, with no real sales data. I will count false greens first.

## Part 9: Feedback and what I changed

| Feedback | From | What I changed, or why I didn't |
| :---- | :---- | :---- |
| How do you decide yellow vs. red when information is missing? Define criteria with a senior valuer and test them on a small sample. | My critique group | Missing information is now always yellow. Red is only for rows whose own data shows a problem. I’ll test the criteria on made-up comps with an answer key. I haven’t talked to a senior valuer yet; that’s Interview 2\. |
| Define rules for each flag and have the system explain its flags. | My critique group | Every flag has a written rule and a one-line reason naming the check that triggered it. Calls to the people in the deal stay with the analyst. |
| The rules are qualitative. Quantify them as metrics. | My critique group | I turned them into numbers kept in a settings file. Red is stake below 100%, size type not SF, or \$/SF off by more than 3%. Yellow is a missing field, no Source, a portfolio row, or \$/SF above 2× or below ½× the list median. I’ll tune the 2× and ½× values in testing. |
| Does the senior valuer see the raw list before screening, or only the comp sheets? | Instructor feedback | The analyst sees the raw list and the screened sheet. The senior sees only the approved screened sheet (green, plus yellow with the analyst’s comment). Red rows stay as a record. |
| What makes a comp yellow instead of red? | Instructor feedback | I wrote the line down: red when the data itself shows it can’t be used as-is, yellow when only a person can resolve it. I’ll test it in Interview 2\. |
| Who turns flagged comps into a value to test “close to the real sale price”? | Instructor feedback | I dropped that test. My first version only flags, so I test against an answer key of planted problems. |
| Mark Green Street “needs checking” and use made-up comps with the same columns. | Instructor feedback | I’m using made-up comps only, so no real Green Street data goes into the system and I don’t need RREA’s answer to build. |
| Your answer key comes from the same rules the system runs, so zero false greens only shows it follows my rules, not that the rules match what analysts do. | Instructor feedback | I added a blind test: an analyst flags my made-up file without seeing my key. I’ll review every row where our flags differ. The key stays out of the agent’s folder. |
| Name the real problem behind the “never fill in a blank” rule. | Instructor feedback | Standard 3 now cites research log \#6: portfolio rows in the real export often had a blank price. |
| When scope changes, what does an analyst need to see to bring a red comp back? | Instructor feedback | Each reason names the check and the value that triggered it, so the analyst can see why it was red. Standard 1 now checks for this. |

