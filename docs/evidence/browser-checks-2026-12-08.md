# Browser Check Evidence — 2026-12-08

All checks used synthetic data. The dashboard check ran against a temporary SQLite app and did not connect to the configured MySQL database.

## TC-08 — Admin period filter retains scroll position

- Setup: temporary SQLite database, synthetic admin account, 40 synthetic requests (30 Open and 10 In Progress).
- Action: at `/dashboard`, scroll to `y = 630.4` and click **New**.
- Result: URL became `/dashboard?q=&period=new`; 30 request rows remained; `scrollY` was `630.4` before and after, a 0 px difference.
- Screenshot: [TC-08-scroll-position.png](./TC-08-scroll-position.png).
- Note: an initial temporary fixture lacked `due_at` and could not render the dashboard. The fixture was corrected and the browser check was rerun successfully; see DEF-003.

## TC-18 — Keyboard focus visibility

- Setup: public `/register` page at desktop viewport.
- Action: press Tab three times from page load.
- Result: focus reached `#full_name`; computed outline was `solid 2.4px`. A 10-step tab walk also showed visible 2.4 px focus outlines on the tested links, inputs, select, and buttons.
- Screenshot: [TC-18-keyboard-focus.png](./TC-18-keyboard-focus.png).
- Limitation: this checks visible focus, not completion and submission of the entire form without a mouse.

## TC-19 — Mobile horizontal overflow

- Setup: public `/register` at 375 x 812 CSS pixels.
- Result: `innerWidth = 375`, document `scrollWidth = 360`, horizontal overflow was false.
- Screenshot: [TC-19-register-mobile.png](./TC-19-register-mobile.png).
- Limitation: only the registration page was checked at this mobile viewport.

## Automated suite evidence

The latest `npm test` run used temporary SQLite storage and reported one passing end-to-end test, zero failures, and exit code 0: [npm-test-2026-12-08.txt](./npm-test-2026-12-08.txt). The suite output is aggregate; individual assertions are in [test/app.test.js](../../test/app.test.js).
