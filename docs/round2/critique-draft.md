# Round 2 — Peer Critique Draft (critique-draft.md)

Reviewer Group: Campus Maintenance System (Nicole, Jesel, Kyla, Mary Danielle)
Evaluated System: CampusCare — Maintenance Portal
Live URL Tested: https://campuscare-production-d574dacf.up.railway.app
Date Tested: December 21–22, 2026

## Critique Findings

Finding: R2-01 Update status dropdown overflows off the right edge of the Manage Requests table
Steps:
1. Log in as Staff (Emma Tiglao).
2. Navigate to /requests/manage.
3. Inspect the ACTION column on the right side of the table.
Result: The Update status dropdown (In Progress / Pending) extends past the right edge of the table card, cutting off its right border and dropdown chevron.
Violates: UI layout / usability consistency on /requests/manage
Severity: Major
Recommend: Constrain the action column and dropdown width (w-full max-w-[160px]) or wrap the table in a responsive scroll container so controls stay inside the card.

Finding: R2-02 Ambiguous helper text for completion proof without a visible upload control
Steps:
1. Log in as Staff (Emma Tiglao).
2. Navigate to /requests/manage.
3. Check the ACTION column directly below the Update status dropdown.
Result: The helper line "Required when marking this request as Completed." appears on every row even when status is Pending or In Progress, with no visible proof-photo upload input in that row.
Violates: Clear form/action feedback and usability microcopy
Severity: Minor
Recommend: Show the helper text and proof-photo upload input dynamically only when Completed is selected, and state clearly that a repair proof photo is required.

Finding: R2-03 Date Submitted timestamps display UTC offset instead of local time
Steps:
1. Log in as a Student (Gavin Cruz).
2. Submit a new request at local time (~11:29 PM / 11:33 PM).
3. Open /requests/1, /requests/2, /requests/mine, or /reports and inspect the timestamp.
Result: Timestamps show 12/21/2026, 3:29:33 PM and 12/21/2026, 3:33:35 PM (8 hours behind local time).
Violates: Accurate local time display / user-facing date formatting
Severity: Minor
Recommend: Format user-facing timestamps using the Asia/Manila (UTC+8) timezone.

Finding: R2-04 Logout icon button signs out immediately without a confirmation prompt
Steps:
1. Log in as a Student or Staff user.
2. Locate the small logout icon button at the bottom-left of the sidebar next to the user profile.
3. Click the logout icon button once.
Result: The user is logged out immediately with no confirmation dialog or hover label.
Violates: Error prevention / accidental action safeguards
Severity: Minor
Recommend: Add a confirmation prompt before ending the session and include a clear Log out label or tooltip.

## Inspection Summary (Security Checks Passed and Round 1 Verification)

- XSS test (<script>alert(1)</script> in Request Title, Location, and Description): PASSED. Rendered safely as literal plain text on the Staff Dashboard without executing scripts.
- Over-long input limits (/requests/new): PASSED client-side. Character counters enforced max limits (100/100 on title, 120/120 on location, 1500 max on description).
- Privileged route check (/admin as Student): PASSED. Returned a clean "Page not found" screen with no data leak.
- Round 1 Fix Verification ([IN-01] Remove hardcoded fallback session secret, Issue #25): RESOLVED via PR #27 (status Done; hardcoded fallback removed from app.js, SESSION_SECRET required via .env, 18 automated tests reported passing).