---
name: comp-checks
description: Give each comp a flag and a reason from the written rules, with thresholds read from settings.yaml.
---

Version: 1.0

The screener reads each threshold from `sources/settings.yaml` (`price_per_sf_tolerance_percent`, `outlier_high_multiple`, `outlier_low_multiple`, `max_age_months`); the numbers written in these rules (1%, 1.5×, 0.6×, 12 months) are the current values from that file.

**Flag assignment** Red if any: Stake is a number other than 100%; size type is not SF; $/SF differs from price ÷ size by 1% or more; price, size or $/SF is zero or negative. Yellow if any: a required field (Source, Date, Address, Price, Size, $/SF, Stake) is blank or isn't a number where one is expected; the row is a portfolio sale; $/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future. Green only if no red or yellow rule applies. Each row gets one flag, the worst one that applies. A value in a required field that isn't a number where one is expected is Yellow even if it also fails a Red rule (for example, Stake 'n/a').

**Red reasons** include the rule that failed, the exact wrong value, and the expected value.

**Yellow reasons** include the rule that failed, the exact flagged value, and why it's a problem.

Only say a field is blank or not a number if that cell is actually empty or non-numeric in sources/sales-comps.csv. Never list a field that has a value.

For **Red reasons** and **Yellow reasons**: if a row trips more than one rule, the Reason must name EVERY rule it tripped, each with the rule, the exact value and the expected value, separated by semicolons — not only the first or worst-ranked one. Example for a row with $/SF 0.00, price 7,360,000, size 64,000: "$/SF is zero (0.00, must be above 0); $/SF doesn't match price ÷ size (0.00, expected 115.00)".

**Columns:** all original input columns unchanged, plus Flag, Reason, and an empty Analyst Comment column. When writing the CSV, always wrap the Reason in double quotes, and wrap any other value that contains a comma in double quotes, so a comma never splits a column.

**Footer:** the run date and time is given in the prompt. Write it exactly as YYYY-MM-DD HH:MM. Never make one up. If none is given, write "run time not provided". Write each footer line so it has no unquoted comma: wrap it in double quotes or avoid the comma, for example "Settings file: sources/settings.yaml (version 1.0)".
