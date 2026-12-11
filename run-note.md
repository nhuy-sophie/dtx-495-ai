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
| 1 | Every row has exactly one flag and a specific reason | Fail | C16's reason named only the zero $/SF check, not the $/SF mismatch, so not every Red reason named every check it tripped. |
| 2 | All planted bad rows (partial stake, $/unit, $/SF mismatch of 1% or more) are flagged red | Pass | C12, C13, C14, C15 and C16 were all Red. None were Green or Yellow. |
| 3 | No value is filled in, removed or changed | Pass | The auditor confirmed all original columns match the input. Blank fields stayed blank. |
| 4 | A comp with a required field blank is never Green | Pass | C17 (Price and $/SF blank) and C18 (Source blank) were both Yellow. |
| 5 | Original columns kept, settings and run date and time shown, version reported | Fail | The footer shows the run date but no time. The auditor flagged it. |

## Rerun (after fixes)
- 12 Green, 8 Yellow, 5 Red.
- C19 is now Yellow.
- The footer shows the run date and time (2026-12-11 11:01, from /run) and comp-checks version 1.0.
- Standard 5: Pass.
- The audit report says no problems.
- 25 of 25 rows correct.
- Standard 1: Pass (only after the rerun) — every Red and Yellow reason now names every check it tripped, including C16, whose reason names both the zero $/SF and the $/SF mismatch.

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
| 2   | first run footer had no time                                                                                                                    | design          | comp-checks footer rule now requires date and time as YYYY-MM-DD HH:MM                                                                                       | format rule alone did not fix it; the footer time was still missing or guessed — actually fixed later in row 8, when /run supplies the current date and time |
| 3   | tricky-blank-source test (test-data/tricky-blank-source) returned all 10 rows Yellow as expected; weakness: every reason uses identical wording | test            | none yet                                                                                                                                                     | passed; no change made                                                               |
| 4   | review found the skill never defined its version, so the footer version was a guess, and the design doc and skill disagreed on the time format  | design          | comp-checks skill now states its own version (1.0) and that thresholds come from settings.yaml; comp-audit Rule 5 now names the time format YYYY-MM-DD HH:MM | rerun footer shows comp-checks version 1.0 and 2026-12-10 21:28; counts still 12/8/5 (this time was later found to be guessed, see row 8) |
| 5   | instructor feedback: C16's reason named only the zero check, not the $/SF mismatch                                                        | design          | comp-checks now requires a Reason to name every rule a row tripped, with each exact value and expected value                                             | rerun: C16's reason names both.                                                            |
| 6   | instructor feedback: C12's comma split its reason into the Analyst Comment column and the auditor missed it                                 | design          | comp-checks always quotes the Reason in the CSV, and comp-audit now reads the CSV like a spreadsheet and checks every row has the same number of columns and an empty Analyst Comment | rerun: all rows keep 14 columns and the audit report confirms column counts. |
| 7   | instructor feedback: the auditor used the same stake test as the screener, so it couldn't catch a wrong flag from the rule itself             | design          | comp-audit now works out each comp's expected flag itself from sources/ and settings.yaml with all flag rules and its own median, then compares it to the screener's flag | I changed C19 to Red in the draft and the auditor reported "Possible wrong flag: row 19 (C19), screener Red, recheck Yellow". |
| 8   | the screener has no clock, so the footer time was guessed or missing (it once showed 09:00 and once had no time), and "Settings file: sources/settings.yaml, version 1.0" had an unquoted comma | design          | /run now gets the current date and time with a shell command and gives it to the screener; comp-checks says never to guess the time, and every footer line is written without an unquoted comma | rerun footer shows 2026-12-11 11:01 and the audit report passes the footer check |
| 9   | a draft reason for C17 said Size was blank when Size was 140000, and the auditor did not catch it                                              | design          | comp-checks only names a field as blank or not a number if that cell really is, and comp-audit checks each such claim against sources/sales-comps.csv | rerun: C17's reason names only Price, $/SF and the portfolio sale, and the auditor verified every blank claim against the input |

## Outlier lines (instructor question)

My 1.5x and 0.6x outlier lines are my own choice, and I found no published number. When real exports come through, I'd check them against what the analyst decides. If most of the comps the system flags as outliers turn out to be good comps once the analyst reviews them, the line is too tight, so I'd widen it. If comps with bad $/SF pass as Green and the analyst or the senior valuer catches them later, the line is too loose, so I'd tighten it. I would keep a count of the analyst's approvals and rejections on the outlier-flagged rows, and move the line in settings.yaml when one side clearly wins. I haven't tested this on real data yet, only my 25 made-up comps.
