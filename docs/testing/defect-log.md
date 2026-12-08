# UniFix Defect Log

Newest first. Historic/runtime and test-fixture issues are identified separately from product-code defects. No failure from the final passing `npm test` run remains open.

| ID | Title | Severity | Priority | Status | Assigned |
| --- | --- | --- | --- | --- | --- |
| DEF-003 | Isolated browser fixture omitted the request target deadline | Minor (test setup) | P2 | Fixed (fixture corrected; no code commit) | Project test author (not recorded) |
| DEF-002 | Exact-limit upload case affected a later Open-filter assertion | Minor (test isolation) | P2 | Fixed (test data withdrawn; no code commit) | Project test author (not recorded) |
| DEF-001 | Admin overview returned a generic 500 from a stale app process | Major | P1 | Fixed (runtime restart; no source commit) | Project owner (not recorded) |

## DEF-003

**Title:** Isolated browser fixture omitted the request target deadline  
**Found by / date:** Test author, 2026-12-08  
**Build / environment:** Working tree; temporary SQLite app on localhost:3001, seeded only with invented data  
**Steps to reproduce:**
1. Insert synthetic request rows directly into the temporary SQLite database without `due_at`.
2. Sign in to the temporary admin app and open `/dashboard`.

**Actual:** Dashboard rendering returned HTTP 500 because the view formats the request target date and the deliberately seeded row had a null `due_at`.  
**Expected:** Browser test data should satisfy the same required request invariants as application-created records.  
**Classification:** Test-fixture setup issue, not a product defect; normal request creation supplies a target deadline.  
**Severity / priority:** Minor / P2 (blocked the isolated browser test setup only).  
**Traces to:** Test setup for TC-08; no product requirement.  
**Status:** Fixed by restarting with complete synthetic rows that included `due_at`; the filter/scroll check then passed.  
**Retest / evidence:** 2026-12-08; see [browser measurements](../evidence/browser-checks-2026-12-08.md) and [TC-08 screenshot](../evidence/TC-08-scroll-position.png). The initial failing trace was not retained.

## DEF-002

**Title:** Exact-limit upload case affected a later Open-filter assertion  
**Found by / date:** Test author, 2026-12-08  
**Build / environment:** Working tree; `npm test`, temporary SQLite database  
**Steps to reproduce:**
1. Submit the exact 5 MiB valid image used by TC-05.
2. Leave its request Open.
3. Run the later Open-status filter assertion, which expected no matching requests after its other fixture requests had changed state.

**Actual:** The test received the newly created maximum-size request instead of the expected empty state.  
**Expected:** The boundary test's temporary request is removed before later assertions that depend on the fixture's Open-request count.  
**Classification:** Test-isolation defect; it did not indicate a product behavior failure.  
**Severity / priority:** Minor / P2 (made the automated suite fail until the fixture was isolated).  
**Traces to:** TC-05 and TC-07; test harness only.  
**Status:** Fixed in `test/app.test.js` by withdrawing the exact-limit request after checking image persistence.  
**Retest / evidence:** 2026-12-08; final `npm test` passed. The intermediate failure output was not retained after replacing the test log with the passing run.

## DEF-001

**Title:** Admin overview returned a generic 500 from a stale app process  
**Found by / date:** User report followed by investigation; original date not preserved in the retained session record  
**Build / environment:** Local Windows development server at `localhost:3000`; a running Node process was using an older controller while newer templates were present  
**Steps to reproduce:**
1. Leave the old Node app process running after the related controller/view changes.
2. Sign in as administrator and open the overview.

**Actual:** The overview displayed the generic error page and returned HTTP 500.  
**Expected:** Administrator dashboard and request views return HTTP 200 with overview content.  
**Severity / priority:** Major / P1 (the administrator's main view was unavailable).  
**Traces to:** FR-08, FR-10, UC-05, TC-08 and TC-09.  
**Status:** Fixed operationally by restarting the app with the current source; no source-code commit was created specifically for this runtime correction.  
**Retest / evidence:** Retained session history records a successful login redirect and HTTP 200 dashboard/filter routes after restart. The original raw network trace/screenshot was not retained; see the [historical retest note](../evidence/DEF-001-admin-overview-history.md) and current [automated test log](../evidence/npm-test-2026-12-08.txt).
