# Audit Report — Screened Comp Sheet

**Auditor:** comp-auditor
**Input checked:** `drafts/screened-comps.csv`
**Sources used:** `sources/sales-comps.csv`, `sources/settings.yaml`
**Analysis date:** 2026-12-11

## Scope and method
Re-ran every flag rule independently from `sources/sales-comps.csv` and `sources/settings.yaml` only (not from the screener's Reason text), applied to all 25 comps (C01–C25), and compared each expected flag with the Flag in the screened sheet. Also checked column integrity, Analyst Comment, row count, original-column preservation, and the footer.

Settings applied (from `settings.yaml` v1.0): stake 100%; size type SF; $/SF tolerance 1%; outlier high 1.5× / low 0.6×; max age 12 months; required fields Source, Sale Date, Address, Price, Size, $/SF, Stake. Run date from the footer: 2026-12-11.

Median of the valid $/SF values = 115.00 (consistent with the bound values in the screened sheet: 172.50 = 1.5 × 115.00 and 69.00 = 0.6 × 115.00). Outlier bounds: high 172.50, low 69.00.

## Findings

### 1. Flags — independent re-run vs screened sheet (rows C01–C25)
Every comp carries exactly one Flag. The independently re-computed flag matches the screened Flag for all 25 rows:

- Green (correct): C01–C10, C24, C25
- Yellow (correct): C11 (portfolio), C17 (Price/$SF blank + portfolio), C18 (Source blank), C19 (Stake not a number), C20 (date > 12 months), C21 (date in future), C22 ($/SF above 1.5× median), C23 ($/SF below 0.6× median)
- Red (correct): C12 (stake 50%), C13 (size type Units), C14 ($/SF mismatch), C15 ($/SF mismatch), C16 ($/SF zero + mismatch)

No `"Possible wrong flag"` findings.

### 2. Reason completeness
Every Red and Yellow Reason names every rule that row tripped:
- C16 names both the zero $/SF and the $/SF mismatch.
- C17 names Price blank, $/SF blank, and portfolio sale.
- All other Red/Yellow rows trip a single rule and name it.

No `"Reason incomplete"` findings.

### 3. Reason accuracy (blank / not-a-number claims)
- C17: Reason says Price and $/SF are blank. In `sales-comps.csv`, both fields are empty. Confirmed correct.
- C18: Reason says Source is blank. In the input, Source is empty. Confirmed correct.
- C19: Reason says Stake is not a number. In the input, Stake = `n/a`. Confirmed correct.
- C16: Reason says $/SF is zero. In the input, $/SF = `0.00`. Confirmed correct.

No `"Reason wrong"` findings.

### 4. Column integrity and Analyst Comment
- All 25 data rows have the same number of columns (14) as the header, including rows with quoted embedded commas (C11, C16, C17) and rows with trailing empty fields.
- Analyst Comment is empty on every data row.

No `"Row N: columns split or Analyst Comment not empty"` findings.

### 5. Row count and original column preservation
- `screened-comps.csv` has 25 data rows (C01–C25) — the same count as `sources/sales-comps.csv`.
- Every original column (Comp ID, Source, Sale Date, Address, City, Size, Size Type, Price, $/SF, Stake, Portfolio Sale) is identical to the input for every row. No values were changed.

### 6. Footer
- Settings file and version: `Settings file: sources/settings.yaml (version 1.0)` ✓
- Run date and time: `2026-12-11 11:01` — format YYYY-MM-DD HH:MM, includes HH:MM ✓
- comp-checks version: `comp-checks version: 1.0` ✓
- No-changes confirmation: `No input values were changed` ✓
- No footer line contains an unquoted comma ✓

## Conclusion
No problems found.

No files other than audit-report.md were changed.