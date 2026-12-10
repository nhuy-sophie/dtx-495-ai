# Test data

Made-up fixtures only. No keys, passwords or logins; all names and addresses are invented.
Each folder holds a `sales-comps.csv` and a `settings.yaml`, so a test run is a complete input pair.

| Test file | Stands in for | Read by | What should happen |
|---|---|---|---|
| `normal/sales-comps.csv` | `sources/sales-comps.csv` — the analyst's comps file as shipped | comp-screener and comp-auditor | Reproduces the baseline: 25 comps, 12 Green, 8 Yellow, 5 Red. |
| `normal/settings.yaml` | `sources/settings.yaml` — the analyst's flag rules | comp-screener and comp-auditor | Thresholds v1.0 applied unchanged; baseline flag counts hold. |
| `tricky-all-clean/sales-comps.csv` | `sources/sales-comps.csv` — a clean comps file | comp-screener and comp-auditor | All 10 rows come out Green; no Red or Yellow reasons; no values filled in. |
| `tricky-all-clean/settings.yaml` | `sources/settings.yaml` | comp-screener and comp-auditor | Same thresholds; confirms clean rows stay Green against the outlier and date rules. |
| `tricky-blank-source/sales-comps.csv` | `sources/sales-comps.csv` — comps with a missing required field | comp-screener and comp-auditor | Every row is Yellow at least; each reason names the blank Source; Source stays blank in the output. |
| `tricky-blank-source/settings.yaml` | `sources/settings.yaml` | comp-screener and comp-auditor | Same thresholds; Source is a required field, so a blank Source blocks Green. |

Note: the subagents' read permissions currently name `sources/sales-comps.csv` and `sources/settings.yaml` only, so these folders are inert until a fixture is swapped into `sources/` or the permissions are pointed at it.
