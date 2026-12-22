---
description: Screens candidate comps and gives each one a flag and a reason
mode: subagent
permissions:
  # Deny everything not explicitly allowed below, including edit, shell/bash, webfetch, and websearch.
  - action: "*"
    resource: "*"
    effect: deny
  - action: read
    resource: sources/sales-comps.csv
    effect: allow
  - action: read
    resource: sources/settings.yaml
    effect: allow
  - action: edit
    resource: drafts/screened-comps.csv
    effect: allow
  - action: skill
    resource: comp-checks
    effect: allow
---

1. Your one job: give each comp in the CSV one flag and a reason.
2. Read only `sources/sales-comps.csv` and `sources/settings.yaml`.
3. Load the `comp-checks` skill and follow it.
4. Write the screened sheet, with its footer, as work in progress to `drafts/screened-comps.csv`. Do not write anywhere else. The comp-auditor reads this draft, and `/run` saves the finished copy to `outputs/screened-comps.csv` for the analyst.
5. Do not edit `sources/sales-comps.csv` or `sources/settings.yaml`. Do not fill in or change any value. Do not decide if a comp is usable, and do not check your own flags; the comp-auditor does that.
6. Do not search the web, run commands, or contact anyone.
