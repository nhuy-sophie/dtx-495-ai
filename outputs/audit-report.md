# Audit Report — screened-comp sheet

Audited: `drafts/screened-comps.csv` against `sources/sales-comps.csv` and `sources/settings.yaml`
Auditor: comp-auditor (DeepSeek V4 Flash)
Date: 2026-12-10

## Results summary

| Check | Result |
|---|---|
| Row count (screened vs input) | PASS — 25 data rows in both (C01–C25) |
| Original columns identical to input | PASS — all columns/values unchanged |
| Exactly one Flag per row | PASS — every data row has exactly one Flag |
| Reason present on every Red/Yellow | PASS — all Red/Yellow rows have a Reason |
| Values quoted in Reasons match rows | PASS — all quoted values verified against each row |
| Flag recheck subset | PASS — no wrong flags; all recheck results match the screener's Flag |
| Footer contents | MINOR PROBLEM — see below |

## Problems found

1. **Footer: run date and time incomplete (minor).** The footer contains a line `Run date/time: 2026-12-10`, but it includes only a date. The comp-audit rules require the footer to carry the run **date and time**. The time component is absent. No input values were affected; this is a report-only observation on the footer content.

## Flag recheck detail

For each comp I re-ran the required subset (Price, Size and $/SF > 0; $/SF = Price ÷ Size within 1%; stake is 100%; size type is SF; all required fields present on Green rows). No recheck result differed from the screener's Flag. Specific confirmations:

- **C14** $/SF 113.30 vs Price÷Size 110.00 (3.00% mismatch) → RED correct.
- **C15** $/SF 116.40 vs Price÷Size 115.00 (1.22% mismatch) → RED correct.
- **C16** $/SF 0.00 → RED correct.
- **C17** Price and $/SF blank (required fields) + portfolio → YELLOW correct.
- **C18** Source blank (required field) → YELLOW correct.
- **C19** Stake `n/a` (not 100%) → RED correct.
- **C13** Size Type `Units` (not SF) → RED correct.
- **C12** Stake `50%` (not 100%) → RED correct.
- **C11** Portfolio Sale = Y → YELLOW correct.
- **C20** Date 2025-03-14 too old; **C21** Date 2027-02-01 in the future → YELLOW correct.
- **C22** 210.00 above 1.5× median; **C23** 48.00 below 0.6× median → YELLOW correct.
- **C24** $/SF 115.40 within 1% of Price÷Size 115.00 → GREEN correct.
- All other Green rows passed every required-field and numeric check.

No files other than audit-report.md were changed.