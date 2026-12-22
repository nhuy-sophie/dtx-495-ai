# Audit Report — drafts/screened-comps.csv

- Sheet audited: `drafts/screened-comps.csv` (comp-screener work in progress)
- Compared against: `sources/sales-comps.csv` (header + 25 data rows, C01–C25)
- Rules and thresholds: `sources/settings.yaml`, version 1.0 (stake 100%, size type SF, $/SF tolerance 1%, outliers 1.5× / 0.6× median, max age 12 months)
- Audit date: 2026-12-10
- Mode: report only — no flag, value, reason, source or input was edited.

## 1. Exactly one Flag per comp — PASS

25 comps, 25 Flag values, one per row:

- Green: 12 (C01–C10, C24, C25)
- Yellow: 8 (C11, C17, C18, C19, C20, C21, C22, C23)
- Red: 5 (C12, C13, C14, C15, C16)

No missing, duplicated or multi-valued flags.

## 2. Reasons on Red/Yellow rows and quoted values — PASS

All 13 Red/Yellow rows have a one-line Reason, and every value quoted in a Reason matches that comp's row:

| Comp | Flag | Quoted in Reason | Matches row |
|---|---|---|---|
| C11 | Yellow | Portfolio Sale = Y | Yes |
| C12 | Red | Stake 50%, expected 100% | Yes |
| C13 | Red | Size Type Units, expected SF | Yes |
| C14 | Red | $/SF 113.30; Price/Size 11,000,000 / 100,000 = 110.00; 3.00% | Yes |
| C15 | Red | $/SF 116.40; Price/Size 8,050,000 / 70,000 = 115.00; 1.22% | Yes |
| C16 | Red | $/SF 0.00; 7,360,000 / 64,000 = 115.00 | Yes |
| C17 | Yellow | Price blank, $/SF blank, Portfolio Sale = Y | Yes |
| C18 | Yellow | Source blank | Yes |
| C19 | Yellow | Stake n/a | Yes |
| C20 | Yellow | Sale Date 2025-03-14, run date 2026-12-10 | Yes |
| C21 | Yellow | Sale Date 2027-02-01, future vs run date 2026-12-10 | Yes |
| C22 | Yellow | $/SF 210.00, 1.5 × 115.00 = 172.50 | Yes |
| C23 | Yellow | $/SF 48.00, 0.6 × 115.00 = 69.00 | Yes |

Arithmetic in the reasons also checks out (C14: 3.30 / 110.00 = 3.00%; C15: 1.40 / 115.00 = 1.22%; C22: 172.50; C23: 69.00).

## 3. Re-run of the required rule subset — PASS (no wrong flags)

Subset re-run per comp: Price, Size and $/SF > 0; $/SF = Price ÷ Size within 1%; Stake = 100%; Size Type = SF; all required fields present on Green rows.

| Comp | Price | Size | $/SF | Price ÷ Size | Diff | Stake | Size Type | Screener | Recheck | Result |
|---|---|---|---|---|---|---|---|---|---|---|
| C01 | 9,240,000 | 84,000 SF | 110.00 | 110.00 | 0% | 100% | SF | Green | Green | Agrees |
| C02 | 13,800,000 | 120,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |
| C03 | 7,800,000 | 65,000 SF | 120.00 | 120.00 | 0% | 100% | SF | Green | Green | Agrees |
| C04 | 16,500,000 | 150,000 SF | 110.00 | 110.00 | 0% | 100% | SF | Green | Green | Agrees |
| C05 | 11,270,000 | 98,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |
| C06 | 8,280,000 | 72,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |
| C07 | 12,100,000 | 110,000 SF | 110.00 | 110.00 | 0% | 100% | SF | Green | Green | Agrees |
| C08 | 6,720,000 | 56,000 SF | 120.00 | 120.00 | 0% | 100% | SF | Green | Green | Agrees |
| C09 | 15,525,000 | 135,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |
| C10 | 10,350,000 | 90,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |
| C11 | 23,100,000 | 210,000 SF | 110.00 | 110.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow comes from the portfolio-sale rule (Portfolio Sale = Y) | Agrees |
| C12 | 9,200,000 | 80,000 SF | 115.00 | 115.00 | 0% | 50% | SF | Red | Red (stake not 100%) | Agrees |
| C13 | 2,340,000 | 18 Units | 130,000.00 | 130,000.00 | 0% | 100% | Units | Red | Red (size type not SF) | Agrees |
| C14 | 11,000,000 | 100,000 SF | 113.30 | 110.00 | 3.00% | 100% | SF | Red | Red ($/SF mismatch ≥ 1%) | Agrees |
| C15 | 8,050,000 | 70,000 SF | 116.40 | 115.00 | 1.22% | 100% | SF | Red | Red ($/SF mismatch ≥ 1%) | Agrees |
| C16 | 7,360,000 | 64,000 SF | 0.00 | 115.00 | — | 100% | SF | Red | Red ($/SF not > 0) | Agrees |
| C17 | blank | 140,000 SF | blank | n/a | n/a | 100% | SF | Yellow | Subset not computable (Price/$/SF blank); Yellow from required-field rule, plus portfolio sale | Agrees |
| C18 | 10,120,000 | 88,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow from required-field rule (Source blank) | Agrees |
| C19 | 8,740,000 | 76,000 SF | 115.00 | 115.00 | 0% | n/a | SF | Yellow | Numeric stake check not computable (Stake n/a); Yellow from required-field-is-not-a-number rule | Agrees |
| C20 | 10,925,000 | 95,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow from date-age rule | Agrees |
| C21 | 6,900,000 | 60,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow from future-date rule | Agrees |
| C22 | 10,500,000 | 50,000 SF | 210.00 | 210.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow from high-outlier rule (210.00 > 172.50) | Agrees |
| C23 | 6,240,000 | 130,000 SF | 48.00 | 48.00 | 0% | 100% | SF | Yellow | Subset clean; Yellow from low-outlier rule (48.00 < 69.00) | Agrees |
| C24 | 10,580,000 | 92,000 SF | 115.40 | 115.00 | 0.35% | 100% | SF | Green | Green (0.35% < 1% tolerance) | Agrees |
| C25 | 11,500,000 | 100,000 SF | 115.00 | 115.00 | 0% | 100% | SF | Green | Green | Agrees |

No `Possible wrong flag` lines: no recheck result differs from the screener's Flag.

Two judgement notes, neither a wrong flag:
- C19 — Stake `n/a` cannot be re-run numerically, so the 100% stake check is inconclusive; flagging it Yellow under the "required field is not a number" rule (rather than Red) is consistent with the settings, since the value is unknown rather than a confirmed partial stake.
- C24 — $/SF 115.40 against Price ÷ Size of 115.00 is a 0.35% difference, inside the 1% tolerance, so Green is correct.

Also checked against the list median used for the outlier rules: the $/SF values in C01–C25 (blanks excluded) give a median of 115.00, matching the median cited in the C22 and C23 reasons.

## 4. Row count and original-column integrity — PASS

- `sources/sales-comps.csv`: 25 data rows (C01–C25). `drafts/screened-comps.csv`: 25 data rows (C01–C25), plus header and 4 footer lines. Comp IDs present exactly once each, in the same order.
- All 11 original columns are identical to the input, in the same order and without a single character changed: Comp ID, Source, Sale Date, Address, City, Size, Size Type, Price, $/SF, Stake, Portfolio Sale.
- Blank and non-numeric entries were preserved as-is, not filled in or cleaned:
  - C17 — Price and $/SF blank.
  - C18 — Source blank.
  - C19 — Stake `n/a`.
  - C12 — Stake `50%` left as 50%.
  - C13 — Size Type `Units`, Size 18.
  - C16 — $/SF `0.00`.
  - C20 — Sale Date 2025-03-14; C21 — Sale Date 2027-02-01.
- Output adds only the expected columns: Flag, Reason, Analyst Comment. Analyst Comment is empty on every row.

## 5. Footer — PASS

| Required element | Found |
|---|---|
| Settings file and version | `sources/settings.yaml (version 1.0)` — matches settings.yaml version 1.0 |
| Run date and time in YYYY-MM-DD HH:MM | `2026-12-10 21:28` |
| Comp-checks version | `1.0` |
| No-changes confirmation | `No input values were changed` |

## Result

**No problems found.**

All five checks pass: one flag per comp, reasons present and accurate on every Red/Yellow row, the required rule subset re-runs to the same flag on all 25 rows, row count and all original column values (including blanks and `n/a`) match the input exactly, and the footer is complete with the date/time in the required format.

No files other than audit-report.md were changed.
