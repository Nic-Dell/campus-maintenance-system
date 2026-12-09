# Deployment record

## Preparation (not a deployment)

| Field | Status |
| --- | --- |
| Date | 2026-12-09 |
| Prepared by | Team member name not provided |
| Target | Render web service, planned name `campus-maintenance-system` |
| Region | Singapore selected in `render.yaml`; align with database/object-store regions |
| Commit | Local changes are not committed; record the deployment commit after review |
| Live URL | Not assigned |
| Database | External managed MySQL-compatible provider not selected; Render's managed database offering is PostgreSQL |
| Image storage | S3-compatible provider and private bucket not selected |
| Build command | `npm ci` |
| Start command | `npm start` |
| Health check | `GET /health` |
| Automatic deploys | Disabled in the Blueprint until explicitly enabled |
| Schema | App creates tables and applies migrations at startup; DB itself must already exist |
| Smoke test | Not run; no live service exists |
| Rollback | After service creation, use Render Deploys/Events to select and roll back to the previous successful application deploy. Review database compatibility separately. |

## Deployment entries

Add a dated entry after each real deploy. Never fill in success, commit, URL, provider, or smoke-test results before verifying them in Render.

| Date/time | Commit | Render service / URL | Schema change | Smoke-test result | Rollback reference |
| --- | --- | --- | --- | --- | --- |
| Pending | Pending | Not deployed | Not applied | Not run | Not applicable |

Database credentials, object-store credentials, and session secrets belong only in Render's environment settings. Do not copy secret values into this record.
