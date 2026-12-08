# UniFix — Campus Maintenance System Showcase and Defense Script

This script follows Sections 22–24 of `INSTRUCTIONS.txt`: the Round 1 showcase, the evidence-based counterpart critique, and the defense. It is written for a four-member team.

> Team note: Replace each speaker label with the actual member's name and speak only about work that person genuinely contributed to. If your instructor requires a different team size, adjust the speaking assignments before presenting.

## Before presenting

Fill in the bracketed details using your real project evidence. Do not claim branches, issues, pull requests, reviews, contributions, test results, or counterpart observations that you cannot show.

- Speaker names and verified contributions for all four members: `[Speaker 1 name and contributions]`, `[Speaker 2 name and contributions]`, `[Speaker 3 name and contributions]`, `[Speaker 4 name and contributions]`
- Test account details: use accounts already set up for the live demonstration. Do not include passwords or private `.env` values.
- GitHub evidence: `[repository link]`, `[actual branches]`, `[issues]`, `[pull requests and reviews]`, `[project board]`, `[commits]`
- Paired team's system and evidence for the critique: `[team name/system observed]`, `[specific page, workflow, or repository evidence]`
- AI disclosure: `[accurate disclosure of AI assistance, if used, consistent with project policy]`

## Section 22 — Round 1 Showcase

### Part 1 — Project introduction

**Speaker 1**

“Good day. We are presenting **UniFix**, our Campus Maintenance System. The problem we address is that campus maintenance requests need a secure, traceable way to be reported, assigned, tracked, and resolved. Without a structured system, students, faculty, and staff may not know whether an issue was received, who is responsible, or when it has been handled.”

“Our target users are students, faculty members, technical team members, and campus administrators. Students and faculty submit and track requests related to campus facilities. Technical team members receive assignments that match their approved specialties. Campus administrators verify accounts, oversee operations, and review campus-wide maintenance trends.”

“The purpose of UniFix is to provide a role-based workflow for the full maintenance lifecycle—from request submission and technician assignment, through work updates and evidence, to resolution and user feedback.”

### Part 2 — Requirements

**Speaker 1**

“The key stakeholders include campus facilities leadership, operations and safety teams, the broader campus community, IT administrators, and our project team and instructor.

“The main functional requirements are: registration with a valid campus ID, administrator verification for staff accounts, request submission with category, campus location, priority, and description, private request tracking, specialty-based technician assignment, documented work updates, and administrative analytics and exports.

“Important non-functional requirements include server-side authorization, input validation, privacy for users' request details and photos, secure password storage, persistent MySQL or MariaDB data, and a mobile-friendly interface.

“Our major use cases include registering and verifying an account, submitting a request, receiving or accepting a matching assignment, documenting work, following a request timeline, submitting a service rating after resolution, and reviewing campus operational reports. These requirements and use cases are documented in `REQUIREMENTS.md`.”

### Part 3 — System demonstration

**Speaker 2**

“I will demonstrate the main user workflow in the working application. A student or faculty member signs in and opens the request form in **Campus Request**.

“The reporter selects the maintenance category and campus location, chooses a priority, adds a description, and may attach an optional issue-area photograph. The server validates the request before saving it and records the initial request history in the database.

“Here is the request detail page. It shows the issue details, location, priority, current status, assigned technician, the request timeline, and any available photos. The reporter can only view requests that belong to their own account.”

**Live demonstration cue:** Sign in with a prepared student or faculty account; open the request form; show the fields and optional photo control; submit a prepared request if it will not disrupt the demonstration database; show the request detail page and timeline.

**Speaker 2**

“When a request is submitted, UniFix checks for an administrator-accepted technician whose specialty matches the request category. It assigns the request to the qualified technician with the fewest active assigned requests. Urgent and high-priority work is prioritized in the technician queue. If no eligible technician is available yet, the request remains open and available for matching staff to claim.”

**Speaker 3**

“A technician signs in to a separate role-based workspace. Their queue is limited to their specialties and to requests already assigned to them. When work begins, the technician records an update and uploads the required before-work photograph. Before resolving the request, the technician uploads an after-work photograph.”

“Each update is attributed to the account that performed it and appears in the request timeline. Once the request is resolved, the original reporter can submit a one-to-five star rating and an optional comment, and can update that feedback later.”

**Live demonstration cue:** Show the technician dashboard and a matching assigned request. If prepared data permits, show the before/after photo controls and the request timeline. Then show the resolved-request feedback form using an already resolved test request.

**Speaker 4**

“UniFix also includes **Campus Pulse**, which surfaces recurring unresolved reports grouped by building and category, and **Campus SLA Watch**, which highlights service targets and approaching or overdue requests.

“Administrators have additional tools. They compare the campus ID shown on a registration against official records and mark the account as Verifying, Accepted, or Rejected. The Analytics page summarizes request volume, priorities, categories, locations, and feedback. Administrators can export report data in CSV or PDF formats.”

**Live demonstration cue:** Show Campus Pulse and Campus SLA Watch on a prepared dashboard. Sign in as an administrator to show the verification page and then Analytics. If database content is available, download one CSV and one PDF report.

### Part 4 — Access control

**Speaker 3**

“Access restrictions are enforced on the server, not just by hiding navigation links. A person must sign in to access protected pages. Only accepted accounts can use the system. Students and faculty can view their own requests; technicians can access matching or assigned work; and only an assigned technician or an administrator can update a request status.”

“For example, I will demonstrate an unauthorized access attempt. A student account tries to open an administrator-only page. The server denies access. A user also cannot view another reporter's request simply by changing the request number in the address bar.”

**Live demonstration cue:** From a student session, visit `/admin/analytics` or `/admin/verifications` and show the denial. If safe prepared accounts are available, try another user's request URL and show that it is denied. Do not expose passwords during this demonstration.

**Speaker 3**

“Passwords are stored as bcrypt hashes. Database operations use parameterized queries, and uploaded profile and request images are stored privately rather than being served as public files.”

### Part 5 — GitHub workflow

**Speaker 4**

“The repository for this project is `[repository link]`. We will show the actual development evidence required by the assignment: branches, issues, the project board, pull requests, code reviews, commits, and each member's contributions.

“Here is `[actual branch or branches]`. Here are `[actual issue numbers and assigned tasks]`. This pull request, `[PR link or number]`, addresses `[issue]`; the changes are `[brief description]`, and the review is by `[reviewer]`. The project board shows `[actual status]`, and the commit history shows `[specific verified contributions]`.

“We will also show the license and our accurate AI-assistance disclosure.”

**Live demonstration cue:** Open the real GitHub repository and show the listed pages. If any required evidence is missing, say so plainly and explain the team's next step—do not imply that a branch, review, issue, or pull request exists when it does not.

### Part 6 — Counterpart critique handoff

**Speaker 4**

“Section 23 requires a professional, evidence-based critique of our paired team's implementation. We will present the observation, the evidence, its impact, and a practical recommendation. We will critique the implementation, not the people.”

Proceed to the Section 23 template below after completing it with actual observations.

## Section 23 — Evidence-Based Counterpart Critique

**Speaker 1**

“Our observation is: `[one specific, neutral observation about the paired team's system or workflow]`.

“The evidence is: `[identify the page, step, test, or repository artifact observed and describe exactly what it showed]`.

“The impact is: `[explain how this affects the user experience, data handling, security, requirements coverage, maintainability, or collaboration]`.

“Our recommendation is: `[a feasible and respectful improvement]`.

“We also observed `[a specific strength, if supported by evidence]`, demonstrated by `[evidence]`. This critique is limited to what we could actually observe; we are not making claims about code or behavior we did not inspect.”

**Preparation checklist (do not read aloud):**

- Evaluate requirements coverage, functionality, user experience, data handling, security, code organization, and GitHub workflow where evidence is available.
- Prepare one or more specific examples. For each example, record the observation, evidence, impact, and recommendation.
- Avoid assumptions about hidden code or untested behavior. Say “we did not verify this” where appropriate.
- Keep the language professional, balanced, and focused on improvements.

## Section 24 — Defense

Each member should answer from their actual contribution. These are sample prompts; the instructor may ask follow-up questions.

### Speaker 1 — Requirements and design

**Possible question:** “What problem does UniFix solve, and who uses it?”

**Answer:** “UniFix gives campus users a secure and traceable way to report and follow maintenance issues. Students and faculty submit and track their own requests, technicians work on qualified assignments, and administrators verify accounts and review campus maintenance activity.”

**Possible question:** “What is Campus Pulse?”

**Answer:** “Campus Pulse groups unresolved requests by exact building and maintenance category. When at least two unresolved reports share the same building and category, the system highlights that recurring issue group first, with higher-priority groups shown earlier. It is a rule-based hotspot indicator, not predictive analytics.”

### Speaker 2 — Request workflow and interface

**Possible question:** “How does a request get created?”

**Answer:** “The request form collects the issue title, category, campus location, optional room or area, priority, description, and optional issue-area photo. The route validates the input, and the request model saves the record and its initial status history.”

**Possible question:** “How does the reporter follow progress?”

**Answer:** “The reporter opens their dashboard and request detail page. The detail page shows the current status, assigned technician, service target, timeline, and available photographs. The server checks ownership before displaying the request.”

### Speaker 3 — Authentication, database, and testing

**Possible question:** “How do authentication and authorization work?”

**Answer:** “Passwords are checked against bcrypt hashes. After sign-in, the application stores the signed-in account in a session. Role middleware protects administrator and technician actions, while request-specific checks enforce ownership, specialty, and assignment rules.”

**Possible question:** “Where is data stored?”

**Answer:** “The default local setup stores account, request, timeline, assignment, and feedback data in MySQL or MariaDB through XAMPP. Request and profile images are stored privately outside the public web directory. phpMyAdmin can inspect the database, but the application connects directly to MySQL.”

**Possible question:** “How do you handle invalid or unauthorized input?”

**Answer:** “The server validates request fields and images before saving. Database writes use parameters. Protected routes check the session, role, and request ownership or assignment. Invalid input receives a validation or access-denied response instead of being accepted.”

### Speaker 4 — Scheduling, reporting, and collaboration

**Possible question:** “How is a technician assigned?”

**Answer:** “For each new request, the system finds administrator-accepted technicians whose specialties match the request category and assigns the work to the matching technician with the fewest active assigned requests. If no eligible technician exists, the request remains unassigned until a qualified technician claims it. Urgent and high-priority requests are prioritized in the queue.”

**Possible question:** “How do you protect report exports?”

**Answer:** “Only administrators can access analytics and export routes. CSV cells are quoted, and values beginning with spreadsheet formula characters are prefixed to reduce spreadsheet formula execution risk. The PDF export is generated server-side from the report data.”

**Possible question:** “Which branch or pull request contains your contribution?”

**Answer:** “My verified contribution is `[feature or files]`. The branch is `[actual branch]`, and the related issue or pull request is `[actual link or number, if it exists]`. I can show the changes and explain how they were tested.”

**Possible question:** “What problem did you encounter and solve?”

**Answer:** “One challenge was `[real problem]`. We investigated it by `[actual steps]`, changed `[actual fix]`, and verified the result with `[actual test, demo, or code evidence]`.”

## Closing

**Speaker 1**

“To summarize, UniFix supports campus account verification and a complete maintenance workflow: reporting, technician assignment, documented progress, resolution, and user feedback. It also provides recurring hotspot and service-target views for campus operations. Thank you. We are ready for your questions.”
