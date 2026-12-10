# Test data

Each folder holds a `sales-comps.csv` and a `settings.yaml`, so a test run is a complete input pair. All data is made up.

| Folder | Rows | Expected result |
|---|---|---|
| `normal/` | 25 | 12 Green / 8 Yellow / 5 Red |
| `tricky-all-clean/` | 10 | all 10 Green |
| `tricky-blank-source/` | 10 | all 10 Yellow |

tricky-all-clean was built but not run yet.

## How to run a test

1. Copy the two files from the test folder into `sources/`, overwriting the existing ones.
2. Run `/run`.
3. Compare the footer counts to the expected result in the table above.
4. Copy the two files from `test-data/normal/` back into `sources/`.
