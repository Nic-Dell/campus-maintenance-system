# AI-Assisted Development Log

This log was assembled from the retained project session summary and current repository state. It records the AI-assisted features relevant to this test lab; it is not asserted to be a complete history of every earlier project change.

| Entry | AI-assisted feature | Related requirements | Implementation area | Tests |
| --- | --- | --- | --- | --- |
| AI-01 | Enforce `@my.edu.ph` for student/faculty registration and profile updates, and `@gmail.com` for technical-team registration and profile updates; verify bcrypt registration behavior. | FR-01, FR-13, FR-14, NFR-02, NFR-04 | `utils/email.js`, authentication/profile controllers, registration/profile views | TC-01, TC-13 |
| AI-02 | Keep administrator request overview/detail read-only while retaining period filtering, evidence, and timeline viewing. | FR-08, FR-19, NFR-03 | Maintenance controller/routes, dashboard and request-detail views | TC-07, TC-08, TC-09 |
| AI-03 | Preserve the dashboard scroll position when GET filters are submitted. | FR-08, FR-19 | `views/dashboard.ejs` | TC-08 |
| AI-04 | Use the supplied system logo in the shared application header and registration flow. | FR-19 | `views/partials/header.ejs`, `public/images/system-logo.png`, stylesheet | TC-21 (asset route and registration markup); visual styling is not exhaustively reviewed |

The tests are written from the stated behavior and use the integration harness or browser measurements rather than treating source-code inspection alone as proof.
