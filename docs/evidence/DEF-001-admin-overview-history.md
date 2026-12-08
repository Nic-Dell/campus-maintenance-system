# DEF-001 Historical Retest Note

The retained session history records the reported administrator overview failure as HTTP 500 while an older Node process was still running against newer templates. After restarting the app process, administrator login redirected successfully and the overview and request-period routes returned HTTP 200.

The original browser network trace and screenshot were not retained, so this note records the available session history rather than presenting a recreated capture as original evidence. Current automated dashboard and filter coverage is in [npm-test-2026-12-08.txt](./npm-test-2026-12-08.txt).
