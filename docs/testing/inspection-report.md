# Code Inspection Report

## Repository Information

| Field | Details |
|---|---|
| Repository inspected | https://github.com/Yanii20/CampusCare |
| Commit inspected | `6d507f5` |
| Branch | `main` |
| Date | December 18, 2026 |
| Duration | [Enter actual duration] |
| Author (counterpart group) | Tanay |
| Reader | Panit |
| Inspector | Lomapag |
| Recorder | Gorobao |
| Moderator | Delloson |

## Modules Inspected

- Authentication and registration
- User profile and password management
- Request creation and management
- Request status updates and ratings
- Dashboard and reports
- Database configuration and SQL queries
- Session configuration
- Error handling
- EJS views and templates
- Testing documentation

## Inspection Findings

| Finding | Location | Checklist Item | Severity | Description | Evidence |
|---|---|---|---|---|---|
| IN-01 | `app.js:209–211` | F – Secrets and credentials | Major (provisional) | A fallback session secret is defined directly in the source code when the environment variable is unavailable. Deployment configuration was not verified. | Session configuration contains a hardcoded fallback value. |

## Checklist Assessment

| Item | Inspection Result | Evidence / Observation |
|---|---|---|
| A – SQL parameterization | Pass for inspected queries | Reviewed queries use prepared statements and parameterized values. The `/reports` route uses fixed SQL fragments and separately supplied parameters. |
| B – Output escaping | Pass for observed tags | The inspected `<%-` occurrences are EJS partial includes. No unescaped user-provided output was identified in those results. |
| C – Server-side validation | Partial | Validation was observed in registration, profile updates, password changes, request creation, and ratings. Not every input and route was inspected. |
| D – Role and ownership checks | Partial | Authentication, role restrictions, and ownership checks were observed in selected routes. Not all protected routes were verified. |
| E – Error handling | Positive evidence | The general error handler returns a generic user-facing message while technical errors are logged server-side. |
| F – Secrets and credentials | Finding recorded | A hardcoded fallback session secret was observed. Git history and deployment configuration were not fully inspected. |
| G – Naming and dead code | Partial | Several inspected function names are descriptive. Dead code was not fully verified. |
| H – Function structure | Partial | The `countRequests()` function was inspected. The one-screen requirement was not checked for every function. |
| I – AI-generated sections and tests | Partial | The AI-assisted development log documents four AI-assisted test entries. Identification of AI-generated code sections was not fully verified. |
| J – Requirements traceability | Partial | A requirements traceability table and 25 documented manual test cases were observed. Some requirements still have documented coverage gaps. |

## Testing Observations

- The testing documentation contains 25 manual test cases marked as passed.
- The requirements traceability table covers functional requirements, non-functional requirements, and information requirements.
- Some requirements have documented testing gaps.
- The `package.json` file does not contain a `test` script.
- The documented manual test cases do not establish that an automated test suite is configured.

## Summary

| Severity | Count |
|---|---:|
| Critical | 0 |
| Major | 1 provisional |
| Minor | 0 |
| Trivial | 0 |

**Recommendation:** Re-inspect

The inspection identified one potential security concern and several checklist items that were only partially verified. Additional inspection evidence is needed before the repository can be considered fully compliant.

