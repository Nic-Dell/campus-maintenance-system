# Turnover note — UniFix Campus Maintenance System

**Written:** 2026-12-09 (deployment preparation only)

## 1. Accounts

Deployment has not occurred. The team must record the named owners of the GitHub repository, Render workspace/service, MySQL provider, and object-storage account before handover. Use the provider's team-member invitation and ownership-transfer features; do not share passwords in this file. Confirm that at least two responsible team members can access each service.

## 2. Secrets

No production secrets have been created. Store `SESSION_SECRET`, database credentials, initial administrator credentials, and object-store access keys only in Render environment settings or the relevant provider's secret manager. Rotate a secret by generating a new value at the provider, updating the service environment, redeploying, and verifying sign-in and image access. Rotating the session secret signs out existing sessions.

## 3. When the site fails

After deployment, check in this order:

1. Render status page and the service's **Events** for a failed or incomplete deploy.
2. Service **Logs** for startup, configuration, or request errors.
3. `GET /health`; it should return HTTP 200 and `{"status":"ok"}` when the database is reachable.
4. MySQL provider status, allowlists/network access, host/port, TLS requirement, database name, and user permissions.
5. Object-store status, bucket name/region/endpoint, private access key, and path-style setting if image operations fail.

Do not post secret values in issues, screenshots, logs, or chat.

## 4. Backups

No production database or backup schedule exists yet. Before launch, configure automated backups with the MySQL provider, identify a restricted backup destination and retention period, and record the command/procedure and last successful restore test here. Object-store versioning/backup policy also needs a decision.

## 5. Known issues and open deployment prerequisites

- The service is configured to use external MySQL because Render's managed database product is PostgreSQL; no provider has been chosen.
- S3-compatible object storage is prepared in code but no provider, bucket, or credentials have been configured.
- The Render Blueprint uses the Free web plan, which may sleep when idle and can have cold starts. Verify current plan limits before the demonstration.
- No live URL, browser smoke tests, deployment log, or clean-clone signature exists yet.
- See [README known limitations](../../README.md#known-limitations).

## 6. Next steps for the next group

1. Choose and provision an external MySQL-compatible database and private S3-compatible object bucket, then enter credentials only in provider dashboards.
2. Review and apply `render.yaml` in Render; confirm runtime, service plan, region, environment variables, network access, and no secret leakage.
3. Deploy from a reviewed commit, complete the [smoke-test checklist](smoke-test.md), configure and test backups, and update the [deployment record](deployment-record.md).
