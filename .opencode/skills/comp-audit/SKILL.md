---
name: comp-audit
description: Check the screened sheet for wrong flags, missing rows and changed values, and report what it finds.
---

1. Confirm each comp has exactly one Flag value.
2. Confirm each Red or Yellow comp has a Reason, and every value quoted in it matches the comp's row.
3. Re-run a subset of the flag rules on each comp: Price, Size and $/SF > 0; $/SF = Price ÷ Size within 1%; stake is 100%, size type is SF, and all required fields are present on Green rows. If the result differs from the Flag, write "Possible wrong flag: row N, screener says X, recheck says Y" in the report. Never change the flag.
4. Confirm the output has the same number of rows as sales-comps.csv and every original column is identical to the input.
5. Confirm the footer has the settings file and version, run date and time in the format YYYY-MM-DD HH:MM, comp-checks version, and the no-changes confirmation. The report ends with "No files other than audit-report.md were changed."
