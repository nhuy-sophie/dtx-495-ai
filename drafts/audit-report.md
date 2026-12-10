# Audit Report — Screened Comps

- Sheet audited: `drafts/screened-comps.csv`
- Compared against: `sources/sales-comps.csv`, `sources/settings.yaml` (version 1.0)
- Audit run date: 2026-12-10
- Skill followed: comp-audit

## Result

**No problems found.**

Every comp carries exactly one Flag, every Red/Yellow comp carries a Reason whose quoted values match its row, the recheck of the rule subset agrees with every Flag, all 25 input rows are present with all original columns identical, and the footer is complete.

## 1. One Flag value per comp

25 comps (C01–C25), 25 Flag values — no blank, duplicated or multi-valued flag.

| Flag | Count | Comps |
|---|---|---|
| Green | 12 | C01–C10, C24, C25 |
| Yellow | 8 | C11, C17–C23 |
| Red | 5 | C12–C16 |

## 2. Reasons on Red and Yellow comps

All 13 Red/Yellow comps carry a Reason; each quoted value was checked against the comp's own row.

| Row | Comp | Flag | Quoted values verified |
|---|---|---|---|
| 12 | C11 | Yellow | Portfolio Sale = Y; Address "Portfolio: 3 bldgs, Kestrel Park" (3-building portfolio) — match |
| 13 | C12 | Red | Stake 50% vs required 100% — match |
| 14 | C13 | Red | Size Type Units vs required SF — match |
| 15 | C14 | Red | $/SF 113.30; 11,000,000 ÷ 100,000 = 110.00; 3.0% difference; expected 110.00 — match |
| 16 | C15 | Red | $/SF 116.40; 8,050,000 ÷ 70,000 = 115.00; 1.22% difference; expected 115.00 — match |
| 17 | C16 | Red | $/SF 0.00; 7,360,000 ÷ 64,000 = 115.00; expected 115.00 — match |
| 18 | C17 | Yellow | Price and $/SF empty; Portfolio Sale = Y; "Portfolio: 2 bldgs, Quarry Rd" (2-building portfolio) — match |
| 19 | C18 | Yellow | Source empty — match |
| 20 | C19 | Yellow | Stake "n/a" — match |
| 21 | C20 | Yellow | Sale date 2025-03-14; cut-off 2025-12-10 (run date 2026-12-10) — match |
| 22 | C21 | Yellow | Sale date 2027-02-01 in the future; run date 2026-12-10 — match |
| 23 | C22 | Yellow | $/SF 210.00; 1.5 × median 115.00 = 172.50 — match |
| 24 | C23 | Yellow | $/SF 48.00; 0.6 × median 115.00 = 69.00 — match |

Median re-derived from the 24 numeric $/SF values (C17 blank): 115.00, so the high/low thresholds 172.50 and 69.00 are correct. No reason quotes a value that is absent from, or different from, its row.

## 3. Recheck of the flag-rule subset

Subset re-run per comp: Price, Size and $/SF > 0; $/SF = Price ÷ Size within the 1% tolerance (settings `price_per_sf_tolerance_percent: 1`); stake = 100% (`stake_percent`); size type = SF (`size_type`); required fields present on Green rows. No mismatch found, so no "Possible wrong flag" entries.

| Row | Comp | Screener | Recheck | Basis |
|---|---|---|---|---|
| 2 | C01 | Green | Green | 9,240,000 ÷ 84,000 = 110.00 (0.00%), all fields present |
| 3 | C02 | Green | Green | 13,800,000 ÷ 120,000 = 115.00 (0.00%) |
| 4 | C03 | Green | Green | 7,800,000 ÷ 65,000 = 120.00 (0.00%) |
| 5 | C04 | Green | Green | 16,500,000 ÷ 150,000 = 110.00 (0.00%) |
| 6 | C05 | Green | Green | 11,270,000 ÷ 98,000 = 115.00 (0.00%) |
| 7 | C06 | Green | Green | 8,280,000 ÷ 72,000 = 115.00 (0.00%) |
| 8 | C07 | Green | Green | 12,100,000 ÷ 110,000 = 110.00 (0.00%) |
| 9 | C08 | Green | Green | 6,720,000 ÷ 56,000 = 120.00 (0.00%) |
| 10 | C09 | Green | Green | 15,525,000 ÷ 135,000 = 115.00 (0.00%) |
| 11 | C10 | Green | Green | 10,350,000 ÷ 90,000 = 115.00 (0.00%) |
| 12 | C11 | Yellow | Yellow | Portfolio Sale = Y; numbers consistent, stake 100%, SF |
| 13 | C12 | Red | Red | Stake 50% ≠ 100% |
| 14 | C13 | Red | Red | Size Type Units ≠ SF |
| 15 | C14 | Red | Red | 113.30 vs 110.00 → 3.00% ≥ 1% |
| 16 | C15 | Red | Red | 116.40 vs 115.00 → 1.22% ≥ 1% |
| 17 | C16 | Red | Red | $/SF 0.00 not > 0 |
| 18 | C17 | Yellow | Yellow | Price and $/SF blank (required) and Portfolio Sale = Y |
| 19 | C18 | Yellow | Yellow | Source blank (required) |
| 20 | C19 | Yellow | Yellow | Stake "n/a" not numeric — 100% cannot be confirmed |
| 21 | C20 | Yellow | Yellow | Date about 21 months old, beyond the 12-month limit |
| 22 | C21 | Yellow | Yellow | Date in the future |
| 23 | C22 | Yellow | Yellow | 210.00 > 172.50 (1.5 × median) |
| 24 | C23 | Yellow | Yellow | 48.00 < 69.00 (0.6 × median) |
| 25 | C24 | Green | Green | 115.40 vs 115.00 → 0.35%, inside the 1% tolerance; no other rule applies |
| 26 | C25 | Green | Green | 11,500,000 ÷ 100,000 = 115.00 (0.00%) |

## 4. Row count and column integrity

- 25 data rows in the sheet, 25 data rows in `sources/sales-comps.csv` (C01–C25, no duplicates, no omissions, same order).
- All 11 original columns kept, in the original order: Comp ID, Source, Sale Date, Address, City, Size, Size Type, Price, $/SF, Stake, Portfolio Sale. Three added columns: Flag, Reason, Analyst Comment (empty on every row).
- Blanks and non-numeric entries preserved exactly: C17 Price and $/SF empty; C18 Source empty; C19 Stake `n/a`; C13 Size Type `Units`; C11 and C17 quoted Address strings containing commas unchanged.
- No value differs from the input, including number formatting (e.g. C13 $/SF `130000.00`).

## 5. Footer

| Footer item | Present | Value |
|---|---|---|
| Settings file | Yes | `sources/settings.yaml` |
| Settings version | Yes | `1.0` (matches `settings.yaml` version: "1.0") |
| Run date and time | Yes | `2026-12-10 21:02` (date and time both present) |
| comp-checks version | Yes | `1.0` |
| No-changes confirmation | Yes | Confirms all original columns and values unchanged, blanks and non-numeric entries kept as-is |

## Notes (checked, not problems)

- C24 carries a $/SF of 115.40 where Price ÷ Size = 115.00; at 0.35% this is inside the 1% tolerance, so Green is consistent with the written rules and no red is due.
- C19 Stake `n/a` was treated under the yellow "required field is not a number" rule rather than the red "stake is not 100%" rule, since the stake is unreadable and cannot be confirmed; the flag is Yellow either way and is reported as-is.
- The previous 10-row report in this file was stale for this 25-row run and has been replaced by this report.

No files other than audit-report.md were changed.
