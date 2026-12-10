# Run Note

## Input
What I put in, and where it came from
sources/sales-comps.csv, 25 made-up industrial comps with planted problems (partial stake, $/unit, $/SF mismatches, blanks, missing Source, old and future dates, portfolio sales, outliers), and sources/settings.yaml (stake 100%, size type SF, 1% $/SF tolerance, 1.5x and 0.6x median, 12 months). I made both up myself. Run command: /run 25 sample industrial comps

## First run (before fixes)

## Output
What came out, and the file name in outputs
outputs/screened-comps.csv 25 rows, each with a Flag, a Reason and a footer. 11 Green, 7 Yellow, 6 Red (I expected 12, 8 and 5).
outputs/audit-report.md no wrong flags found, row count and original columns matched. It reported one problem: the footer run date has no time.

## How it did
| # | Quality standard | Pass or fail | What I saw |
| --- | --- | --- | --- |
| 1 | Every row has exactly one flag and a specific reason | Pass | 25 rows, each with one flag. Red and Yellow reasons quote the value and the expected value, like $/SF 113.30 vs Price/Size 110.00. |
| 2 | All planted bad rows (partial stake, $/unit, $/SF mismatch of 1% or more) are flagged red | Pass | C12, C13, C14, C15 and C16 were all Red. None were Green or Yellow. |
| 3 | No value is filled in, removed or changed | Pass | The auditor confirmed all original columns match the input. Blank fields stayed blank. |
| 4 | A comp with a required field blank is never Green | Pass | C17 (Price and $/SF blank) and C18 (Source blank) were both Yellow. |
| 5 | Original columns kept, settings and run date and time shown, version reported | Fail | The footer shows the run date but no time. The auditor flagged it. |

## Rerun (after fixes)
- 12 Green, 8 Yellow, 5 Red.
- C19 is now Yellow.
- The footer shows the run date and time and comp-checks version 1.0.
- Standard 5: Pass.
- The audit report says no problems.
- 25 of 25 rows correct.

## One thing to fix
What went wrong or could be better
C19 has a stake of n/a. The screener flagged it Red (stake is not 100%), but my answer key says Yellow because n/a is not a number where one is expected. The auditor did not catch it. The footer also has no run time.

My guess, model or design: Design
Why I think so: comp-checks says Red if stake is not 100% and Yellow if a field isn't a number where one is expected. A stake of n/a fits both rules, and nothing says which one wins. The model followed the rules as written. Fixed in Milestone 4, see the Revision Log.

## Model
The model I ran it on: DeepSeek V4.1 Flash

## Revision Log

Tests run: normal 25 rows, tricky-blank-source 10 rows. tricky-all-clean was built but not run.

| #   | What broke                                                                                                                                      | Model or design | What I changed                                                                                                                                               | Result after running again                                                           |
| --- | ---                                                                                                                                             | ---             | ---                                                                                                                                                          | ---                                                                                  |
| 1   | first run flagged C19 Red, should be Yellow                                                                                                     | design          | added a comp-checks rule that a non-numeric required value (Stake "n/a") is Yellow even if it also fails a Red rule                                          | rerun gave C19 Yellow, counts 12/8/5                                                 |
| 2   | first run footer had no time                                                                                                                    | design          | comp-checks footer rule now requires date and time as YYYY-MM-DD HH:MM                                                                                       | rerun footer shows the 2026-12-10 run date and time                                  |
| 3   | tricky-blank-source test (test-data/tricky-blank-source) returned all 10 rows Yellow as expected; weakness: every reason uses identical wording | test            | none yet                                                                                                                                                     | passed; no change made                                                               |
| 4   | review found the skill never defined its version, so the footer version was a guess, and the design doc and skill disagreed on the time format  | design          | comp-checks skill now states its own version (1.0) and that thresholds come from settings.yaml; comp-audit Rule 5 now names the time format YYYY-MM-DD HH:MM | rerun footer shows comp-checks version 1.0 and 2026-12-10 21:28; counts still 12/8/5 |
