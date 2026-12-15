# Lab 2 Mutation Checks

Each mutation was applied temporarily to the implementation and tested against its intended regression test. All three mutations were detected successfully, and the original implementation was restored before the final test runs.

| Mutation | Temporary change | Test that detected it | Result |
|---|---|---|---|
| M1 — request description minimum | Lowered the minimum accepted description length from 20 to 19 characters. | `validateMaintenanceRequest > validates description length: 19 characters below minimum` | Failed as expected: the validator incorrectly accepted 19 characters. [Captured output](../evidence/mutations/M1-validation-red.txt) |
| M2 — request ownership | Reversed the reporter ownership condition in request detail authorization. | `maintenance routes > denies student s2 access to student s1 request 7` | Failed as expected: the unauthorized student received 200 instead of 403. [Captured output](../evidence/mutations/M2-ownership-red.txt) |
| M3 — administrator role | Replaced the admin-only route middleware with pass-through middleware. | `maintenance routes > refuses a student access to administrator verification` | Failed as expected: the student received 200 instead of 403. [Captured output](../evidence/mutations/M3-admin-role-red.txt) |

Screenshots of the failed test outputs for M1, M2, and M3 are included in the `evidence/mutations/` directory. The corresponding text outputs are also saved for documentation. All temporary mutations were reverted, restoring the original implementation before the final test runs.