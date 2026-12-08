# Defect Triage

## Handout exercise: sample Campus Document Request System defects

This is the handout's hypothetical other-group system, not a list of UniFix defects. Estimates are the supplied estimates. Severity and priority are separate judgments. The 16-hour plan front-loads data exposure and security, then the required performance target and user-facing issues. The cutoff is after H-02 at 15.75 hours.

| Order | ID | Defect | Severity | Priority | Estimate (h) | Running total (h) |
| ---: | --- | --- | --- | --- | ---: | ---: |
| 1 | H-01 | Student can open another student's request by changing URL id | Critical | P1 | 2.00 | 2.00 |
| 2 | H-04 | Failed login logs the typed password | Critical | P1 | 1.00 | 3.00 |
| 3 | H-05 | Request form has no CSRF token | Major | P1 | 2.00 | 5.00 |
| 4 | H-11 | Database failure reveals stack trace, paths, and database user | Major | P1 | 1.00 | 6.00 |
| 5 | H-07 | Refresh after submission duplicates the request | Major | P1 | 1.50 | 7.50 |
| 6 | H-10 | Focus outlines removed across the application | Major | P1 | 0.50 | 8.00 |
| 7 | H-12 | GET logout can be triggered cross-site | Minor | P2 | 1.00 | 9.00 |
| 8 | H-06 | Status is conveyed by color alone | Major | P2 | 1.50 | 10.50 |
| 9 | H-09 | Queue takes 9 seconds against a 2-second NFR | Major | P2 | 4.00 | 14.50 |
| 10 | H-13 | Long purpose breaks phone layout | Minor | P3 | 1.00 | 15.50 |
| 11 | H-02 | Login heading typo | Trivial | P4 | 0.25 | 15.75 |
| — | — | **16-hour cutoff; 0.25 hours remain** | — | — | — | — |
| 12 | H-03 | Monthly report crashes when month has no requests | Major | P2 | 3.00 | 18.75 |
| 13 | H-14 | Queue timestamps are eight hours behind | Major | P2 | 2.00 | 20.75 |
| 14 | H-08 | CSV garbles names containing ñ in Excel | Minor | P3 | 2.00 | 22.75 |
| 15 | H-15 | Planned bulk import fails above 1,000 rows | Trivial | P4 | 5.00 | 27.75 |

### Deferred items and Known-issues entries for the exercise

- **H-03:** Defer the empty-month report correction because it is a month-end, office-head-only path; document that an empty reporting month currently errors and provide the operator a manual no-data report procedure.
- **H-14:** Defer the timezone correction because it requires a two-hour change and the higher-priority security, access, and performance work consumes the window; Known issues must warn staff to verify displayed times against the source timezone.
- **H-08:** Defer Excel-specific encoding work because the CSV remains available and higher-priority user/security issues consume the remaining time; Known issues must warn users that names with ñ may display incorrectly in Excel.
- **H-15:** Defer the planned import limit because the feature is not in the showcase scope and is planned for next semester; Known issues must state that imports above 1,000 rows are unsupported.

## UniFix defect triage

The estimates below are retrospective planning estimates, not measured labor time. All three recorded issues are resolved; there are no deferred UniFix defects.

| Order | ID | Issue | Severity | Priority | Estimate (h) | Running total (h) | Resolution |
| ---: | --- | --- | --- | --- | ---: | ---: | --- |
| 1 | DEF-001 | Stale process caused admin overview 500 | Major | P1 | 0.50 | 0.50 | Restarted current app process; dashboard retested |
| 2 | DEF-002 | Boundary upload test polluted a later filter assertion | Minor | P2 | 0.25 | 0.75 | Withdrawn test request; suite rerun |
| 3 | DEF-003 | Synthetic browser fixture omitted required target date | Minor | P2 | 0.25 | 1.00 | Re-seeded valid isolated test rows; browser test passed |

The final automated test run passes. No commit or pull request was created in this session; the repository owner still needs to review and commit the documentation and test changes.
