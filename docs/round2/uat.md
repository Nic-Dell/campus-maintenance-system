# Round 2 — User Acceptance Testing (UAT)

## Session 1 — P1
- Participant: P1 — third-year student, first use (no names)
- Date: December 18, 2026
- Device: Android phone, Chrome browser
- Task: "Report a Broken Cabinet in Room 201 and later verify whether a technician has already been assigned to it."
- Result: Completed
- Time: 2min 12s (132s)

### Observations
- `00:12` Typed "rm01" directly into the description box before noticing there was a separate Building / Room input field → `DEF-001` (`Minor/P3`)
- `01:27` Uploaded a photo from the device that was rejected because the file type was not supported → `DEF-002` (`Minor/P3`)
- `02:12` Clicked the information timeline looking for the latest status update → `DEF-003` (`Minor/P2`)

### Afterwards
- Confusing: "I wasn't sure if the photo actually attached because it only showed the filename, and I kept clicking the title expecting another page to open."
- Expected: A small thumbnail preview before submitting and a clearer "View details" link or button on each submitted request row.

---

## Session 2 — P2
- Participant: P2 — college instructor, first use (no names)
- Date: December 19, 2026
- Device: Windows laptop, Microsoft Edge
- Task: "Submit a request for flickering lights in Lab 3."
- Result: Completed
- Time: 1min 24s (84s)

### Observations
- `00:18` Navigated to the request form and entered Lab 3 details.
- `00:40` Stopped for ~8 seconds at the category dropdown, unsure whether flickering lights belong under "Electrical" or general "Maintenance" → `DEF-004` (`Minor/P3`)
- `01:05` Selected the closest category, typed a brief description, and submitted the request.
- `01:20` Opened the requests list and verified the status showed correctly.

### Afterwards
- Confusing: "The category dropdown didn't clearly say whether lighting issues go under 'Electrical' or general 'Maintenance', and I wasn't sure if I should specify which bulb was flickering."
- Expected: "A short example under each category (like 'Electrical — lights, outlets, wiring') so it's faster to pick the right one."

---

## Session 3 — P3
- Participant: P3 — technical team member (technician), first use (no names)
- Date: December 19, 2026
- Device: Windows laptop, Chrome browser
- Task: "Find the pending maintenance request for the broken cabinet in Room 201, accept it, and update its status to in progress."
- Result: Completed
- Time: 1min 4s (64s)

### Observations
- `00:10` Opened the technician dashboard and immediately saw the list of pending requests.
- `00:24` Scanned the list for Room 201 and opened the ticket details.
- `00:39` Clicked "Accept Request" without hesitation; the ticket moved to the active list.
- `00:55` Updated the status to `In Progress` and confirmed the change reflected on the page.

### Afterwards
- Confusing: "Nothing major, though filtering by room or status would help once there are more requests."
- Expected: "Accepting a ticket and updating its status worked the way I expected."

---

## Summary
- Participants: 3 (P1 — third-year BSIT student; P2 — college instructor; P3 — technical team member/technician)
- Tasks: 3
- Completion rate: 3/3 (100%)
- Median time: 1min 24s (84s)
- Defects produced: DEF-001, DEF-002, DEF-003, DEF-004