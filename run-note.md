# Run Note

## Input
What I put in, and where it came from
sourcessales-comps.csv, 25 made-up industrial comps with planted problems (partial stake, $unit, $SF mismatches, blanks, missing Source, old and future dates, portfolio sales, outliers), and sourcessettings.yaml (stake 100%, size type SF, 1% $SF tolerance, 1.5x and 0.6x median, 12 months). I made both up myself. Run command run 25 sample industrial comps

## Output
What came out, and the file name in outputs
outputsscreened-comps.csv 25 rows, each with a Flag, a Reason and a footer. 11 Green, 7 Yellow, 6 Red (I expected 12, 8 and 5).
outputsaudit-report.md no wrong flags found, row count and original columns matched. It reported one problem the footer run date has no time.

## How it did
 #  Quality standard  Pass or fail  What I saw 
 ---  ---  ---  --- 
 1  Every row has exactly one flag and a specific reason  Pass  25 rows, each with one flag. Red and Yellow reasons quote the value and the expected value, like $SF 113.30 vs PriceSize 110.00. 
 2  All planted bad rows (partial stake, $unit, $SF mismatch of 1% or more) are flagged red  Pass  C12, C13, C14, C15 and C16 were all Red. None were Green or Yellow. 
 3  No value is filled in, removed or changed  Pass  The auditor confirmed all original columns match the input. Blank fields stayed blank. 
 4  A comp with a required field blank is never Green  Pass  C17 (Price and $SF blank) and C18 (Source blank) were both Yellow. 
 5  Original columns kept, settings and run date and time shown, version reported  Fail  The footer shows the run date but no time. The auditor flagged it. 

## One thing to fix
What went wrong or could be better
C19 has a stake of na. The screener flagged it Red (stake is not 100%), but my answer key says Yellow because na is not a number where one is expected. The auditor did not catch it. The footer also has no run time.

My guess, model or design Design
Why I think so comp-checks says Red if stake is not 100% and Yellow if a field isn't a number where one is expected. A stake of na fits both rules, and nothing says which one wins. The model followed the rules as written. I will test this in Milestone 4.

## Model
The model I ran it on DeepSeek V4.1 Flash

## Revision Log

| #   | What broke                                                                                                 | Model or design | What I changed                                                                                                                                                                                                         | Result after running again                                                   |
| --- | ---------------------------------------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | C19 (Stake "n/a") came out Red, but it should be Yellow because "n/a" isn't a number where one is expected | Design          | .opencode/skills/comp-checks/SKILL.md: added a rule that a non-numeric value in a required field is Yellow even if it also fails a Red rule, and clarified that the Red stake rule applies to a number other than 100% | C19 came out Yellow. Counts matched my answer key: 12 Green, 8 Yellow, 5 Red |
| 2   | The footer showed the run date but no time, so Standard 5 failed                                           | Design          | .opencode/skills/comp-checks/SKILL.md, Rule 5: run date and time now in the format YYYY-MM-DD HH:MM                                                                                                                    | The footer now shows the run date and time. The auditor no longer flags it   |
| 3   | Tested tricky-blank-source (10 comps, every Source blank). Nothing broke. One weakness: all 10 reasons use the same wording and don't say why a missing Source matters              | Design (minor) | No change yet. Possible fix: have comp-checks Rule 3 add "why it matters" to each Yellow reason                                                                             | All 10 rows Yellow, Source stayed blank, auditor found no problems, footer shows 2026-12-10 20:55                              |
|     |                                                                                                            |                 |                                                                                                                                                                                                                        |                                                                              |