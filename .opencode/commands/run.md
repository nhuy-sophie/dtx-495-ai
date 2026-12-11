---
description: Run the full comp-screener first path on the comps file
---

Run the comp-screener first path on the comps file:

0. Get the current date and time with a shell command (in PowerShell: `Get-Date -Format "yyyy-MM-dd HH:mm"`) and give that exact text to the comp-screener as the run date and time.
1. Use the @comp-screener subagent to screen `sources/sales-comps.csv` with `sources/settings.yaml`. Save its work in progress in `drafts/screened-comps.csv`.
2. Use the @comp-auditor subagent to audit `drafts/screened-comps.csv` against `sources/sales-comps.csv` and `sources/settings.yaml`. Save its report in `drafts/audit-report.md`.
3. Save the finished results in `outputs/`: copy `drafts/screened-comps.csv` to `outputs/screened-comps.csv` and `drafts/audit-report.md` to `outputs/audit-report.md`.
4. Stop. Show me the finished screened sheet, the audit report, and every flag or problem that needs my decision. Ask me to approve each flag or fix the inputs and re-run with `/run`. Do not approve, fix, or change any flag or value, and never make the analyst decision yourself.
