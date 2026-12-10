---
name: comp-checks
description: Give each comp a flag and a reason from the written rules, with thresholds read from settings.yaml.
---

**Flag assignment** Red if any: stake is not 100%; size type is not SF; $/SF differs from price ÷ size by 1% or more; price, size or $/SF is zero or negative. Yellow if any: a required field (Source, Date, Address, Price, Size, $/SF, Stake) is blank or isn't a number where one is expected; the row is a portfolio sale; $/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future. Green only if no red or yellow rule applies. Each row gets one flag, the worst one that applies.

**Red reasons** include the rule that failed, the exact wrong value, and the expected value.

**Yellow reasons** include the rule that failed, the exact flagged value, and why it's a problem. If several rules failed, report all reasons for the worst color.

**Columns:** all original input columns unchanged, plus Flag, Reason, and an empty Analyst Comment column.

**Footer:** settings file and version, run date and time, comp-checks version, and confirmation that no input values were changed.
