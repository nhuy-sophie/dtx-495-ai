# Answer key (keep OUT of the sources folder; do not commit real data here)
Run date assumed: Dec 2026. List median $/SF = $115.00. Outlier lines: above $172.50 or below $69.00.

| Flag | Rows | Why |
|---|---|---|
| Red | C12 | Stake 50% |
| Red | C13 | Size type Units ($ per unit in the $/SF column) |
| Red | C14 | $/SF 113.30 vs 110.00 expected (3.0% off) |
| Red | C15 | $/SF 116.40 vs 115.00 expected (1.2% off) |
| Red | C16 | $/SF is 0 |
| Yellow | C11 | Portfolio sale (all data present) |
| Yellow | C17 | Portfolio sale; Price and $/SF blank |
| Yellow | C18 | Source blank |
| Yellow | C19 | Stake "n/a", not a number |
| Yellow | C20 | Sale date 2025-03-14, over 1 year old |
| Yellow | C21 | Sale date 2027-02-01, in the future |
| Yellow | C22 | $/SF 210, above 1.5x median |
| Yellow | C23 | $/SF 48, below 0.6x median |
| Green | C01-C10, C24, C25 | C24 is 0.35% off price / size, inside the 1% tolerance |

Totals: 5 Red, 8 Yellow, 12 Green = 25 rows.
