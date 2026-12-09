# Deployment smoke test

**Status:** Not run. No Render service or public URL has been created. Do not record expected results as observed results.

After the first deployment, replace `https://<render-service>.onrender.com` with the actual HTTPS URL. Save the real command output and one screenshot per browser check, using invented accounts and request data only.

## Terminal checks

```powershell
curl.exe -i https://<render-service>.onrender.com/health
curl.exe -i https://<render-service>.onrender.com/requests/new
```

| Check | Expected | Actual |
| --- | --- | --- |
| `GET /health` | HTTP 200 and `{"status":"ok"}` | Not run |
| `GET /requests/new` without a session | HTTP 302/303 with `Location: /login` | Not run |

## Browser checks

| Check | Expected | Actual / evidence |
| --- | --- | --- |
| Register a synthetic student/faculty account | Account is created and redirects to sign-in | Not run; screenshot pending |
| Sign in as reporter and submit a request | Dashboard/detail confirms request creation | Not run; screenshot pending |
| Sign in as technician and update assigned work | Timeline shows status and evidence | Not run; screenshot pending |
| Sign in as admin and review/administer the request | Admin view behaves according to role permissions | Not run; screenshot pending |
| Log out, then reopen a protected route | Redirects to sign-in | Not run; screenshot pending |

Record date, service commit, exact status codes, sanitized output, and screenshot filenames after checking the actual live app. Never include real student data or secrets.
