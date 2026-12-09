# UniFix user guide

This guide is written for students, faculty, technical team members, and administrators. Use invented names, email addresses, campus IDs, and maintenance details during training. Screenshots were captured locally with fictional accounts and request data; they are not evidence of a live Render deployment. The sample request has no uploaded photographs.

## Sign in for the first time

Use this task to create your account or open an account that an administrator has prepared.

1. Open the UniFix sign-in page.
2. If you do not have an account, select **Create an account**.
3. Enter your full name, approved role, campus ID, email, and password. Students and faculty use `@my.edu.ph`; technical team members use `@gmail.com` and choose at least one specialty.
4. Select **Create account**. If you registered as a technician, wait for an administrator to accept your account.
5. Return to **Sign in**, enter your email and password, and select **Sign in**.

**Expected result:** Students and faculty go to their dashboard after registration and sign-in. Technicians can sign in only after their account is accepted.

**Screenshot:** [Local sign-in page](screenshots/first-login.png).

## Submit and track a campus request (student or faculty)

Use this task to report a campus maintenance issue and follow its status.

1. Sign in and select **New request**.
2. Enter a short title, select a maintenance category, campus building, room/area, and priority.
3. Describe what is happening in at least 20 characters. Optionally add an issue-area photo.
4. Select **Submit request**.
5. On the request detail page, review the confirmation, evidence, current status, and timeline.
6. To find the request later, select **Dashboard** and open its title.
7. While the request is Open, select **Withdraw request** only if you no longer need the work.
8. After resolution, submit or update a rating and written service feedback from the request page.

**Expected result:** You see a request reference and a timeline. You can view only requests you reported.

**Screenshot:** [Synthetic student request and timeline](screenshots/reporter-request.png).

## Accept and document work (technical team)

Use this task to take responsibility for an eligible request and record the work.

1. Sign in after an administrator accepts your technician account.
2. On **Dashboard**, review open requests in your assigned specialties.
3. Open an unassigned eligible request and select **Accept request**.
4. When work begins, open the assigned request, add an update note, attach a before-work photo, and choose **In Progress**.
5. When work is complete, add a completion note, attach an after-work photo, and choose **Resolved**.
6. Check the timeline to confirm your updates and evidence are visible.

**Expected result:** The request is assigned to you; status changes and notes appear in the request timeline. The application requires photo evidence before starting or resolving work.

**Screenshot:** [Synthetic technician update form](screenshots/technician-work.png).

## Verify a technician and review requests (administrator)

Use this task to approve technical team accounts and oversee the campus request queue.

1. Sign in with an administrator account provisioned by the system owner.
2. Open **Admin verification**.
3. Review a pending technician's details and selected specialties.
4. Select **Mark verifying**, **Accept**, or **Reject** on the technician's account.
5. Open **Dashboard** and use the request periods/status filters to find requests.
6. Open a request to review any submitted photo evidence and its timeline. The admin request view is read-only for work status.
7. Open **Analytics** to review campus-level summaries or export the CSV/PDF when authorized.

**Expected result:** Accepted technicians can sign in. The administrator can review available request evidence, timelines, and analytics without performing technician status updates.

**Screenshots:** [Synthetic admin queue with the New filter selected](screenshots/admin-queue.png) and [read-only request detail and timeline](screenshots/admin-request-detail.png).

## Update your profile

Use this task to keep your contact details and profile image current.

1. Sign in and select **Profile**.
2. Edit your name or role-valid email address. Technicians can also update their specialties.
3. Optionally choose a JPEG, PNG, or WebP profile photo no larger than 5 MB.
4. Select **Save profile** and review the confirmation.

**Expected result:** Your updated details appear in the profile. Students/faculty use `@my.edu.ph`; technical team accounts use `@gmail.com`.

**Screenshot:** [Synthetic profile page](screenshots/profile.png).

## Sign out

Use this task to end your authenticated session on a shared device.

1. Select **Sign out** in the top navigation.
2. If you open a protected page again, return to **Sign in**.

**Expected result:** The session ends and protected pages redirect you to sign in.

**Screenshot:** [Signed-out sign-in page](screenshots/sign-out.png).

## Troubleshooting

| What you see | What to do |
| --- | --- |
| Your technician account is waiting for review | Ask the campus administrator to review the technician verification queue. |
| Your email is rejected | Check the role-specific domain: `@my.edu.ph` for students/faculty and `@gmail.com` for technicians. |
| A request photo is rejected | Use a valid JPEG, PNG, or WebP file no larger than 5 MB. |
| You cannot open a request | Confirm you are signed in as its reporter, assigned technician, eligible specialty technician, or administrator. |
| A form says it could not be verified | Reload the page and submit again so the form has a current session CSRF token. |
| The site is unavailable | Check Render service status and logs, then `/health` and the database connection. See the [turnover note](turnover.md). |
