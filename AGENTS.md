# AGENTS.md

**Comp Screener — read this first.** This is the short handbook for every agent on this project. The full design is in `design/milestone-2-final.md`.

## Who this is for

The system produces a **screened comp sheet**: a spreadsheet with one row per candidate comp. Each row has a green, yellow or red flag, a one-line reason, and an empty analyst comment column. A footer shows the settings used and the run date.

It is for the **valuation analyst**. They review the flags, collect any missing data, make the final call on each yellow, and decide if sale-leaseback/arm's length. The **senior valuer** only sees the analyst-approved sheet.

**First path:** the comps file and settings go in, and the screened sheet and audit report come out, ready for the analyst.

`sources/sales-comps.csv + sources/settings.yaml → comp-screener → drafts/screened-comps.csv → comp-auditor → drafts/audit-report.md → outputs/ → valuation analyst`

- In: `sources/sales-comps.csv`, `sources/settings.yaml`
- Out: `outputs/screened-comps.csv`, `outputs/audit-report.md`
- Done when: `outputs/screened-comps.csv` has one flag and reason per row plus a footer, `outputs/audit-report.md` is written, and all 5 standards pass against the expected results in `test-data/README.md`.
- Left for later: collecting missing data and the sale-leaseback call (done by hand by calling deal parties); the senior valuer and reviewer steps (they start only after the analyst approves the sheet).

## Team

### Agents and skills on the first path

| Agent | Its one job | Skill | Reads | Writes |
|---|---|---|---|---|
| **comp-screener** | Give each comp in the CSV one flag and a reason | comp-checks | `sources/sales-comps.csv`, `sources/settings.yaml` (from the analyst) | `drafts/screened-comps.csv` (finished copy saved by `/run` in `outputs/`) |
| **comp-auditor** | List every problem found in `screened-comps.csv` (or "No problems found") | comp-audit | `drafts/screened-comps.csv` (from comp-screener); `sources/sales-comps.csv`, `sources/settings.yaml` (from the analyst) | `drafts/audit-report.md` only (finished copy saved by `/run` in `outputs/`) |

**comp-screener**
- Allowed: read `sources/sales-comps.csv` and `sources/settings.yaml`; write `drafts/screened-comps.csv` only.
- Not allowed: edit the inputs, search the web, run commands, contact anyone, fill in or change any value, decide if a comp is usable, or check its own flags (comp-auditor does that).

**comp-auditor**
- Allowed: read `drafts/screened-comps.csv`, `sources/sales-comps.csv`, `sources/settings.yaml`; write `drafts/audit-report.md` only.
- Not allowed: edit or overwrite `screened-comps.csv`, change any flag or value, edit sources, search the web, run commands, or contact anyone. It reports; it never fixes.

**Skills**
- **comp-checks** (used by comp-screener): give each comp a flag and a reason from the written rules, with thresholds read from `settings.yaml`.
- **comp-audit** (used by comp-auditor): check the screened sheet for wrong flags, missing rows and changed values, and report what it finds.

### People who make a call

- **Valuation analyst** — the human decision-maker on this path. Reviews the flags, collects missing data, makes the final call on each yellow, and decides if sale-leaseback/arm's length. Reads the screened sheet and audit report, then approves each flag or fixes the inputs and re-runs. Only the analyst-approved sheet goes to the senior valuer.

## Folders

| Folder | What belongs | First-path files |
|---|---|---|
| `sources/` | Inputs from the analyst. Read-only: never edit. | `sales-comps.csv`, `settings.yaml` |
| `drafts/` | Work in progress from the agents. | `screened-comps.csv`, `audit-report.md` |
| `outputs/` | Finished results, ready to hand off. | `screened-comps.csv`, `audit-report.md` |

- `sources/sales-comps.csv` — 25 made-up industrial comps with a Source column and planted problems.
- `sources/settings.yaml` — the flag rules (which checks are on) and thresholds: stake 100%, size type SF, 1% $/SF tolerance, 1.5× / 0.6× median, 12 months.
- `drafts/screened-comps.csv` — comp-screener's work in progress; read by comp-auditor.
- `drafts/audit-report.md` — comp-auditor's work in progress.
- `outputs/screened-comps.csv` — finished copy of the screened sheet; handed to the analyst.
- `outputs/audit-report.md` — finished copy of the audit report; handed to the analyst.
- `answer-key.md` — the expected flag for every planted row. It is not part of the project; the user keeps it for testing only. **Agents never read it.**

The two agents write only the one file their card allows, and only to `drafts/`. `/run` saves the finished copies in `outputs/`. Nothing else is created or changed.

## Rules every agent follows

### Data integrity
- Never fill in, remove or change any value, even by one character. Every blank or mismatch in the input is still a blank or mismatch in the output, and that row is at least yellow. *(Standard 3)*
- Every input row appears in the output, with exactly one flag and a reason. *(Standard 1)*
- Keep all original columns unchanged. *(Standard 5)*
- Any required field blank — including Source — is never green. Required fields: Source, Date, Address, Price, Size, $/SF, Stake. *(Standard 4)*

### Flagging (comp-checks)
- Read the thresholds from `settings.yaml`.
- **Red** if any: stake is not 100%; size type is not SF; $/SF differs from price ÷ size by 1% or more; price, size or $/SF is zero or negative.
- **Yellow** if any: a required field (Source, Date, Address, Price, Size, $/SF, Stake) is blank or isn't a number where one is expected; the row is a portfolio sale; $/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future.
- **Green** only if no red or yellow rule applies.
- Each row gets one flag: the worst one that applies.
- Every partial stake, every $/unit mixed with $/SF, and every $/SF mismatch of 1% or more must come out red — never green or yellow. *(Standard 2)*
- **Red reasons** name the rule that failed, the exact wrong value, and the expected value.
- **Yellow reasons** name the rule that failed, the exact flagged value, and why it's a problem.
- If several rules failed, report all reasons for the worst color.

### Output (comp-screener)
- Save the work in progress to `drafts/screened-comps.csv`. `/run` saves the finished copy as `outputs/screened-comps.csv`.
- Columns: all original input columns unchanged, plus Flag, Reason, and an empty analyst comment column.
- Give each row a one-line reason.
- Footer: the settings file and version, the run date and time, the comp-checks version, and confirmation that no input values were changed. The output reports its own version here. *(Standard 5)*

### Audit (comp-audit)
- Write only `drafts/audit-report.md`. `/run` saves the finished copy as `outputs/audit-report.md`.
- Confirm each comp has exactly one Flag value.
- Confirm each Red or Yellow comp has a Reason, and every value quoted in it matches the comp's row.
- Re-run this subset on each comp: Price, Size and $/SF > 0; $/SF = Price ÷ Size within 1%; stake is 100%; size type is SF; all required fields present on Green rows. If the result differs from the Flag, write `"Possible wrong flag: row N, screener says X, recheck says Y"`. Never change the flag.
- Confirm the output has the same number of rows as `sales-comps.csv` and every original column is identical to the input.
- Confirm the footer has the settings file and version, run date and time, comp-checks version, and the no-changes confirmation.
- End the report with `"No files other than audit-report.md were changed."`

### Boundaries (both agents)
- Read only your listed inputs; write only your one allowed output file, in `drafts/`.
- No web search, no commands, no contacting anyone.
- comp-screener does not decide if a comp is usable and does not check its own flags.
- comp-auditor reports only; it never edits, overwrites or fixes anything.
- Only the valuation analyst makes the call. Agents do not collect missing data or make the sale-leaseback/arm's length call.
