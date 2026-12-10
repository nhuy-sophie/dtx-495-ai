---
name: comp-checks
description: Give each comp a flag and a reason from the written rules, with thresholds read from settings.yaml.
---

Version: 1.0

The screener reads each threshold from `sources/settings.yaml` (`price_per_sf_tolerance_percent`, `outlier_high_multiple`, `outlier_low_multiple`, `max_age_months`); the numbers written in these rules (1%, 1.5×, 0.6×, 12 months) are the current values from that file.

**Flag assignment** Red if any: Stake is a number other than 100%; size type is not SF; $/SF differs from price ÷ size by 1% or more; price, size or $/SF is zero or negative. Yellow if any: a required field (Source, Date, Address, Price, Size, $/SF, Stake) is blank or isn't a number where one is expected; the row is a portfolio sale; $/SF is above 1.5× or below 0.6× the list median; the date is more than 1 year old or in the future. Green only if no red or yellow rule applies. Each row gets one flag, the worst one that applies. A value in a required field that isn't a number where one is expected is Yellow even if it also fails a Red rule (for example, Stake 'n/a').

**Red reasons** include the rule that failed, the exact wrong value, and the expected value.

**Yellow reasons** include the rule that failed, the exact flagged value, and why it's a problem. If several rules failed, report all reasons for the worst color.

**Columns:** all original input columns unchanged, plus Flag, Reason, and an empty Analyst Comment column.

**Footer:** settings file and version, run date and time in the format YYYY-MM-DD HH:MM, comp-checks version 1.0, and confirmation that no input values were changed.
