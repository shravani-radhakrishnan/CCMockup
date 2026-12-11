# Cloud Club: Platform Functionality

What each part of the Cloud Club prototype does, for the four user types (Client, Consultant, Vendor, Admin) and for onboarding.

> **Prototype note.** These are static HTML mockups with demo data. Emails, e-signatures, downloads and payments are simulated (a toast appears or an activity log entry is added). Where something is simulated, this document says so.

| Portal | File | Who uses it |
|---|---|---|
| Sign-up and onboarding | `index.html` | Everyone (invite-only) |
| Client portal | `client-portal.html` | Companies hiring consultants |
| Consultant portal | `consultant-portal.html` | Independent consultants and consultants invited by a vendor |
| Vendor portal | `vendor-portal.html` | Companies supplying consultants |
| Admin portal | `admin-portal.html` | Cloud Club staff (super admin) |

---

## 1. How the platform works

```
Client posts a job  →  Skai matches consultants  →  Client requests interview
→ Consultant accepts  →  Interview rounds  →  Client confirms hire (engagement details)
→ Cloud Club reviews and extends the offer  →  Consultant accepts
→ Client signs  →  Consultant / Vendor signs  →  Engagement confirmed → Project, hours, invoices, payments
```

- **Invite-only.** Candidates, clients and vendors are invited by Cloud Club (Admin). Vendors invite their own consultants.
- **Money flows through Cloud Club.** The client pays Cloud Club the **bill rate**. Cloud Club pays the consultant or vendor the **pay rate**. The difference is Cloud Club's **margin**. Only Admin sees all three.
- **Three kinds of consultant:**
  - **Independent:** signs up directly and signs their own agreement.
  - **Via a vendor:** invited by a vendor. The vendor owns the rate and the contract. The consultant's rate and employer details are read-only.
  - **Via their own corporation (C2C) or as a 1099 contractor:** chosen during contract confirmation. 1099 contractors have a $5/hr fee deducted.

---

## 2. Onboarding (`index.html`)

Every flow ends on a "ready" screen that points to the first things to do in the dashboard.

### 2.1 Consultant (candidate)

| # | Step group | What happens |
|---|---|---|
| 1 | Create your account | First and last name, email, phone, password, terms agreement |
| 2 | Verify your email | Code verification |
| 3 | Resume and professional profiles | Upload resume (PDF or Word) with a parsing animation, add LinkedIn and other profiles |
| 4 | Review your profile | Headline, country, state, city, primary time zone |
| 5 | Validate your experience | Work experience entries (manual add or edit) |
| 6 | Confirm your expertise summary | Certifications and expertise summary |
| 7 | Opportunity preferences | What they want (full-time, part-time, fractional, contract-to-hire, permanent, open), work arrangement (remote, hybrid, on-site), travel and relocation willingness |
| 8 | Current work situation | Employee, contractor, between roles, and so on |
| 9 | Availability | Earliest start date, min and max hours per week, recurring availability windows |
| 10 | Desired rate | Target rate and lowest acceptable rate |
| 11 | Work authorization and engagement method | US work authorization (citizen, green card, visa or EAD with type and sponsorship question, not authorized). Engagement method: C2C via own corporation, via employer, via another corporation, 1099, or not sure. Entity, tax and bank details come later, only if selected |
| 12 | Profile complete ("Welcome to the Club!") | Shows what the dashboard offers: browse opportunities, review profile, talk to Skai, skills verification, testimonial request, availability |

### 2.2 Consultant invited by a vendor

Same as above, with these changes:
- Account step becomes **Accept your invitation**. Name, email and phone come from the vendor and are locked. The consultant only creates a password.
- Email verification and the desired rate step are removed.
- The work step becomes **Your work details**: employer, employment type, work authorization and visa type are read-only. The vendor manages them.
- Deep link: `index.html?consultant_invite=<id>`.

### 2.3 Vendor (invite-only)

| # | Step group | What happens |
|---|---|---|
| 1 | Account admin | First and last name, title, work email, phone, password. **The first person to sign up becomes the account admin and owner** |
| 2 | Verify your email | Code verification |
| 3 | Company | Legal company name, address, country, city, state, ZIP |
| 4 | Delivery profile | Delivery team size and active bench size (W2 employees), technologies and specializations |
| 5 | Account ready | Suggests: invite consultants, track the roster, complete the company profile, manage engagements |

Deep link: `index.html?vendor_invite=1`.

### 2.4 Client (invite-only)

| # | Step group | What happens |
|---|---|---|
| 1 | Create your company account | Company, website, name, job title, email, password |
| 2 | Verify your email | Code verification |
| 3 | How will you use Cloud Club | **Hire for our company** or **Hire for client projects**. The choice sets the rest of the flow. Another use case can be added later in settings |

**Branch A: hiring for their own company**

| # | Step | What happens |
|---|---|---|
| 4 | About your company | Industry, employee count, location, how they heard about us |
| 5 | What brings you here | Goals (find an expert, build a team, get project delivery, ongoing support, assess or plan, explore) |
| 6 | Where are you today | Active need, evaluating, planning, budgeting, exploring |
| 7 | Your technology | Relevant technology areas |
| 8 | Workspace ready | Routes: create a job posting, get help from Skai. The goals selected highlight related next steps |

**Branch B: hiring for client projects (firms such as consultancies and agencies)**

| # | Step | What happens |
|---|---|---|
| 4 | About your firm | IT consulting or systems integration, management consulting, agency, staffing or recruiting, software company with services, other |
| 5 | About your company | Employee count, location, how they heard about us |
| 6 | Your client focus | Industries the firm serves (up to three) |
| 7 | Firm-specific question | IT: how they staff client work. Agency: services provided, and platforms if marketing automation is chosen. Other: where support is needed |
| 8 | What brings you here | Goals specific to client work |
| 9 | Workspace ready | Create a job posting or get help from Skai |

Deep link: `index.html?client_invite=<id>`.

### 2.5 Admin
There is no onboarding for Admin. Admin signs in with `admin@cloudclub.com` as a super admin.

---

## 3. Client portal

**Navigation:** Profile, Searches, Saved talent, Interviews, Projects, Payments, Referrals, and Settings. A **New Job Posting** button is always available.

### 3.1 Profile
- Company profile: company details, website and documents.
- **"Get started with Cloud Club"** checklist for new accounts: complete company profile, create a first job posting, review matched consultants, request interviews.
- Profile completeness indicator.

### 3.2 Job postings and searches
- **Two ways to create a job posting**, started from New Job Posting:
  - **Manual form** with four steps: *Hiring needs* (why hiring, role type, seniority), *Engagement details* (hours, dates, budget), *Skill set and experience* (technologies, skills and their importance), *Work location and availability* (where, when, meetings). The form is validated before posting. A job description can be uploaded.
  - **With Skai**, the AI assistant. The client describes the need in chat and Skai fills in the same form. Free text is read and synced to the form.
- **Use an existing posting** to start a new one from a previous one.
- **Searches** lists every posting with its status (Matching, drafts) and matched candidates. Drafts are saved until posted. Postings can be deleted.
- **Job postings page** summary: open postings, candidates in the pipeline, and drafts not posted.
- **Consultant search results:** ranked matches with match details. Clicking a consultant opens a **consultant profile** with experience, skills and certifications. Consultants can be saved to **Saved talent**.
- Consultant identity is masked until the interview is confirmed.

### 3.3 Interviews
- **Request an interview** with a matched consultant: choose at least two business days, pick time slots (days offered to one consultant are reserved so interviews don't clash), or book through Google Calendar. Choose interview type and interviewers.
- Status moves from **awaiting** to **accepted** once the consultant picks a slot. Once accepted: the video link, **Join interview**, **Copy link** and **View resume** appear.
- **Multi-round interviews:** a round timeline (for example "1/2 rounds"). After each round the client chooses to:
  - **Hire Consultant**
  - **Schedule another interview** or **Move to round N** (reuses interviewers and format)
  - **Hold** (and resume later)
  - **Pass on Candidate** (with a reason)
  - **Mark interview completed**
- **Confirm engagement details (hiring):** pre-filled from the job posting and company profile. The client reviews and edits the job description, start and end dates, hours, billing contact, **PO number** (required for invoicing if the company uses POs), and **payment terms** (with an info tooltip). On confirm, Cloud Club is notified to review, and the consultant is told about the offer.
- **Offer and contract progress tracker** shown on the interview: Offer sent → Client contract → You sign → Consultant contract → Confirmed.
  - The client can **Review and sign contract** when it is ready.
  - A PO number can be added or updated at any time, even after signing.
  - *Prototype:* "Preview next step" simulates Cloud Club sending the contract.

### 3.4 Projects and timesheets
- **Projects** are grouped by company with progress, hours delivered vs total, status (On track, At risk, Completed), and the consultants on each project. Stat cards (companies, projects, in delivery, hours delivered) switch between **Monthly** and **Yearly**.
- **Timesheet:** pick project, consultant and month. Shows monthly total against expected hours, each week's status, and the daily logged hours with tasks.
- Week statuses: Draft (consultant still logging), Submitted (awaiting your approval), Approved, Rejected.
- Actions: **Approve week hours** or **Request changes** (a written reason is required; the consultant must resubmit).

### 3.5 Payments
- Billable hours and amounts due per payment: consultant, project, work period, hours, rate, amount due, anticipated pay date, status (Upcoming, Processing, Due, Paid).
- Stat cards (Paid, Outstanding, Upcoming, Billable hours) by month or year. Filters by status and pagination.

### 3.6 Referrals, saved talent, settings
- **Referrals:** a one-time referral code (can be regenerated), invite by email, referral history with status (Invited, Signed up, Hired).
- **Saved talent:** consultants bookmarked from results. Approved as is for now. Planned: once a client has interviewed a consultant or has already seen their complete profile, that profile stays fully visible from Saved talent (everything that is not confidential, so employer names stay hidden).
- **Settings:** account details, email notification toggles (consultant matches, interview updates, payment reminders, timesheets to approve, referral activity), appearance (light, dark, colour themes), security.
- **Notifications** bell and a **Cloud Club support chat**.

---

## 4. Consultant portal

**Navigation:** My Profile, Interviews, Offers, Projects, Payments, Referrals, and Settings.

### 4.1 My Profile
- Header with headline, location, time zone and resume.
- **Profile strength** meter with a checklist: upload resume, headline, experience overview, at least three skills, a certification, work preferences, a reference, LinkedIn, and a skills verification request.
- **Four tabs:**
  - **CC Resume:** headline, experience overview, skills and technologies, work experience, certifications, linked accounts (LinkedIn, Trailblazer and others), connected account details.
  - **Work Preferences:** contract type, work authorization, address, rate, and roles. Required to be matched. A "!" badge shows until it is complete.
  - **Documents:** upload and manage files, including C2C documents.
  - **References:** request a reference from a colleague or client and see received ones.
- **Request skills verification:** a free verification interview with Cloud Club, listed on the profile checklist. **Availability** (recurring windows and hours per week) is edited under Work Preferences.
- Consultants invited by a vendor see their employer and rate details as read-only.

### 4.2 Interviews
- Cards for each interview request: role, time zone, hours per week, rate, contract length, work mode, required experience and technologies, and job details.
- **The client's identity is hidden** (shown as "Confidential · [industry] company") until the interview is accepted.
- Status: Awaiting your reply, Interview accepted, Declined.
- Actions: **Accept** by picking one of three proposed slots, or from the client's Google Calendar. **Reject** with a reason.
- After acceptance: date, time, and access to the video link.

### 4.3 Offers
- A hero card shows the current offer with a progress tracker. The stages are: **Offer Extended → Offer Accepted → Client Signed → Awaiting (Employer / Consultant) Signature → Contract Signed.** For consultants who work through a vendor or employer, the last step reads "Awaiting Employer Signature" and the employer signs on their behalf.
- Offer details: role, client, hours per week, rate (hidden for vendor-managed consultants), start and end dates, work mode, **View job details**.
- Actions:
  - **Accept offer.** Acceptance is preliminary until agreements are signed.
  - **Request changes or ask questions.** The offer stays open and Cloud Club follows up (status "Changes Requested").
  - **Decline offer** with a required reason.
  - **Confirm contract details** (contract confirmation flow, below).
  - **Review and sign agreement** when ready.
- Contract confirmation flow: *terms*, *logistics* (if not already complete), *details* (legal name, **C2C** vs **1099** contractor, corporation name, address, EIN, authorized signer, bank details; 1099 shows the $5/hr fee notice), *documents*. Progress can be saved and resumed. Details are remembered for the next offer.
- **Offer history** table: past offers with status Accepted, Withdrawn or Declined, and the reason.
- Signing the contract creates an **active project**.

### 4.4 Projects and timesheets
- **Projects:** each accepted offer shows dates, hours per week, rate, status, **Contract and documents**, and **Log hours** or **View timesheet**.
- **Timesheet:** log hours per day (task, technology, note). Weekly states: draft, submitted, approved, changes requested. Submit a week for client approval. A rejected week must be corrected and resubmitted.

### 4.5 Payments, referrals, settings
- **Payments:** invoices and payments to the consultant, with status. **Edit payment details** (bank).
- **Referrals:** one-time code and invite-by-email, as in the client portal.
- **Settings:** account details, payment details, linked accounts, email notifications (offers, interviews, timesheets, payments, referrals), appearance, security and legal, **Close account**.
- **Notifications** bell and **Cloud Club support chat**.

---

## 5. Vendor portal

**Navigation:** Company, Dashboard, Projects, Hours, Invoices, Payments, Team, and Settings. Items a person has no permission for are hidden.

### 5.1 Company
View and edit company profile, admin details, delivery team size and bench, technologies, and **bank details** (account and routing, masked). Editing requires the matching permission.

### 5.2 Dashboard (consultant roster)
- Stat cards: total on roster, awaiting response, in onboarding, active.
- Roster table with status filters (All, Invited, Onboarding, Active, Revoked) and search.
- **Invite consultant:** name, email, phone, **FTE or Contractor**, work authorization (with visa type for visas), **rate range** (low and high), and **rate visibility** for the consultant: *Hidden*, *View only*, or *View and manage*. Duplicate emails are blocked. After sending, the invitation can be **copied as a link**, **resent**, or **revoked**. Once accepted, the consultant's name and email are locked.
- **Preview the consultant's onboarding** from the row menu.
- Work authorization also offers **International** for non-US consultants. The target rate range is the total hourly rate Cloud Club pays the vendor, so it includes the vendor's markup.
- **Full consultant profile:** clicking a consultant (or *View full profile & resume* in the row menu) opens their complete Cloud Club profile and the Cloud Club-generated resume, including employer names that clients never see. Experience, skills and the resume are view-only for now. The vendor can edit only **availability** (available start date, hours per week); it is meant to show on the consultant's profile and feed matching. Vendors can **upload a resume on the consultant's behalf**; it is sent to the consultant to review and confirm, and the profile becomes discoverable only after they confirm. Consultants keep their own login and maintain their professional profile, and vendors keep control of commercial details (rate and rate visibility). In this mockup the change is saved for the vendor only and does not yet reach the consultant portal or matching.

### 5.3 Team and access
- **The first vendor to sign up is the account admin and owner.** They can invite teammates (recruiters and others) **up to 5 at a time**, each with a default access level.
- Access levels (shown as read-only info cards):

| Permission | Admin | Recruiter | Viewer |
|---|---|---|---|
| View consultants | Yes | Yes | Yes |
| Invite and edit consultants | Yes | Yes | No |
| View projects and hours | Yes | Yes | Yes |
| View invoices and payments | Yes | No | No |
| View company profile | Yes | Yes | Yes |
| Edit company profile | Yes | No | No |
| Bank details | Yes | No | No |
| Manage team and access | Yes | No | No |

- The admin can change a person's level, edit individual permissions (a person then shows as **Custom**), resend or revoke invitations.
- **Transfer ownership** to an active teammate, with undo. The new owner becomes admin.
- **Preview as:** the admin can view the portal as any teammate to check what they see.

### 5.4 Projects
Projects the vendor's consultants are working on, grouped by **client company**. Each project shows progress, status, dates, hours per week, the consultants, and an **Hours** button. Month and year switch.
Three views: **Active projects** (confirmed engagements, with Hours and Documents & Agreements), **Potential opportunities**, and **Completed** (finished projects, same layout).
**Potential opportunities** lists searches where the vendor's consultants were asked to interview or received an offer: client, role, engagement details (start, end, hours per week, rate paid to the vendor), each consultant's interview and offer status (Interview requested, Interviewing, Pending offer, Offer accepted, and so on), the agreement status, and the pending action (for example *Sign contract paperwork*). Only the vendor's own consultants appear, never other candidates in the search. The consultant responds to interviews and accepts offers; the vendor signs the paperwork. Once an offer is accepted and signed, the engagement moves to Active projects.

### 5.5 Hours
**Read-only** timesheets from the client portal's layout: project and consultant selectors, month, week statuses (Consultant is still logging, Awaiting client approval, Approved by client), and daily entries. The vendor follows along; the **client** approves. With the invoices permission, a **View invoices** shortcut appears for approved weeks.

### 5.6 Invoices
Weekly invoices for approved hours, billed to Cloud Club: consultant, client and project, period, hours, **pay rate**, amount, status (Pending approval, Issued, Paid), and a PDF download. Month and year totals.

### 5.7 Payments
What **Cloud Club pays the vendor**: a "next payment" banner (amount, date, bank account), totals for Paid, Processing and Upcoming, and a table of payments (Upcoming, Processing, Paid). Payments go out about 14 days after a week's hours are approved. The "Bank details" shortcut appears only with the bank permission.

> Vendors only ever see **pay rates**. Client bill rates and Cloud Club's margin are never shown in the vendor portal.

### 5.8 Settings and notifications
Account details with a profile photo, notification preferences (invitation accepted, completed onboarding, reminders, digest), two-factor option, password reset, appearance. A notifications bell lists activity.

---

## 6. Admin portal

**Navigation:** Overview, Candidates, Clients, Vendors, **Offers**, Invitations, and Settings. The admin is a super admin with access to all portals.

### 6.1 Overview
- Greeting and quick invite buttons for candidates, clients and vendors.
- Stat cards (candidates, clients, vendors, searches) with a weekly trend.
- **New sign-ups** chart and **Search activity** chart, with hover details.
- **Sign-up funnel:** Invited → Signed up → Finished onboarding → Ran a search, with drop-off at each step and a "pending invitations" step.
- **What people are searching for:** technologies ranked by search count, with a "trending this week" marker (scrolls).
- **Needs attention:** invitations not accepted after 2 or more days, and people stalled in onboarding for 3 or more days. **Resend** is one click.
- **Latest searches** feed.

### 6.2 Candidates, Clients, Vendors
- Each has a **Nested** view and a **List** view, search, filters, and **Invite** button.
- **Nested view** groups people by their relationship:
  - **Vendors** contain their consultants, with each consultant's clients.
  - **Candidates** are grouped under their vendor, or under **Independent**.
  - **Clients** contain their consultants, with engagement status (Offer out, Engaged and so on) and "via [vendor]" or "Independent".
  - Groups expand and collapse, with **Expand all / Collapse all**.
- **List view** columns: candidates (role, vendor or Independent, clients, status, searches, last search), clients (company, consultants, status, searches), vendors (company, status, consultants, clients, bench, technologies).
- **Detail drawer** (click any row): email at the top with a primary **Email** button, profile details, **relationships** (a vendor's consultants and clients served, a candidate's vendor and clients, a client's consultants), search history, contact history, private admin notes, and **Suspend or Reactivate account**.
- **Send email** dialog: subject, message, and up to 5 attachments (10 MB total).

### 6.3 Offers
One place to manage every offer between client, consultant and (if any) vendor.

**List**
- Summary cards (click to filter): **Needs Cloud Club**, **Out for signature** (with a count waiting 3 or more days), **Awaiting consultant**, **Confirmed** (with weekly margin).
- Filters: All, Needs Cloud Club, Out for signature, Awaiting consultant, Signed, Declined or withdrawn. Search by client, consultant, vendor or role.
- Each row: role and client, consultant (and vendor or Independent), bill and pay rate with margin per hour and percent, dates, weeks and hours, status with a six-segment progress bar, who the offer is waiting on (and how long, with an overdue flag), and the next action button.
- Rows needing Cloud Club action sort first.

**Offer drawer**
- **Progress steps:** Review → Offer extended → Accepted → Client signs → Consultant (or Vendor) signs → Confirmed.
- **Waiting-on banner** with the next action.
- **People:** client, consultant and vendor (or "Independent"), each opens their profile.
- **Signatures:** offer acceptance, client agreement, and consultant or vendor agreement, each marked signed, pending (with days waiting) or not sent.
- **Money:** client bill rate, consultant or vendor pay rate, Cloud Club margin ($ per hour and %), plus estimated client billing, payout and margin over the whole contract.
- **Engagement details:** role, dates, duration, hours per week, work mode, contract type, payment terms, PO number.
- **Activity timeline** and private admin notes.

**Admin actions**

| Action | What it does |
|---|---|
| **Review and extend offer** | Edit role, dates, hours, work mode, bill and pay rates (live margin check; pay must be below bill) and add a message. Extends the offer to the consultant. If the consultant requested changes, their question is shown here |
| **Edit offer terms** | Change terms on an offer already in progress |
| **Send agreement** | To the client (after the consultant accepts), then to the consultant or vendor (after the client signs). Choose the agreement template and edit the message |
| **Send reminder** | To whoever the offer is waiting on (consultant, client or vendor), with an editable message. Shows when they were last reminded |
| **Update status** | Move to any stage, with a note (reason required for declined or withdrawn) and an option to notify the people involved |
| **Withdraw offer** | Needs a reason. Voids agreements not yet signed |
| **Download agreements** | For signed offers (simulated) |

**Offer stages**

| Stage | Meaning | Who acts |
|---|---|---|
| Awaiting Cloud Club review | Client confirmed engagement details | Cloud Club: review and extend |
| Offer extended | Sent to the consultant | Consultant |
| Changes requested | Consultant asked questions or changes | Cloud Club |
| Offer accepted | Consultant accepted | Cloud Club: send client agreement |
| Awaiting client signature | Client agreement sent | Client |
| Preparing agreement | Client signed | Cloud Club: send consultant or vendor agreement |
| Awaiting consultant (or vendor) signature | Agreement sent | Consultant or vendor |
| Signed, confirmed | All signed; engagement and project start | none |
| Declined / Withdrawn | Closed | none |

Confirmed offers show the client-consultant link as **Engaged**, and offers in progress as **Offer out**, on the Candidates, Clients and Vendors screens.

### 6.4 Invitations
Table of all invitations (invitee, type, company, sent date, status). Actions: **Send invite** (candidate, client or vendor with name, email and company), **Resend**, **Copy link**, **Revoke**. Duplicate emails are blocked.

### 6.5 Settings
Account details, platform controls (invite-only sign-ups, manual approval of new clients, invitation link expiry), email notifications (new sign-ups, accepted invitations, stalled onboarding, weekly digest), appearance, security (two-factor, password reset, active sessions).

---

## 7. Known gaps and open decisions

1. **Offers: admin step is not yet reflected in the other portals.** The admin portal treats every client hire as passing through Cloud Club, which reviews and extends the offer. The client portal currently says the consultant "has been emailed their offer" as soon as the client confirms, and the consultant portal shows the offer as already extended. The step names also differ across the three portals (admin: Review, Offer extended, Accepted, Client signs, Consultant signs, Confirmed; consultant: Offer Extended, Offer Accepted, Client Signed, Awaiting Signature, Contract Signed; client: Offer sent, Client contract, You sign, Consultant contract, Confirmed). They should be aligned.
2. **Simulated actions.** Emails, agreement sending, signatures, downloads, payments and reminders are not real. The admin portal stores offers in the browser (`localStorage`); other data is demo data.
3. **Admin data is not linked to the other portals.** Offers, hours and payments shown in the vendor and client portals are separate demo data. They do not update from admin actions.
4. **Vendor portal.** There is no vendor-side offer view yet. Vendors cannot see or sign an offer in their own portal.
5. **Shared code.** The client and vendor portals each carry their own copy of the Projects, Timesheet and Payments styles and logic.

---

## Update: one portal, two account types (client / vendor)

There is no separate vendor portal. Vendors and end clients sign in to the same portal (`client-portal.html`). The account type (`client` or `vendor`) is stored with the account (`cc_account_type`) and decides which side panel and pages load:

- **client**: Profile, Searches, Saved talent, Interviews, Projects, Payments, Referrals
- **vendor**: Company, Dashboard, Projects, Hours, Invoices, Payments, Team

An invited vendor finishes onboarding and lands in this same portal with the vendor tabs. `vendor-portal.html` is only a redirect to `client-portal.html?type=vendor` so old links keep working.

## Update: consolidated invoicing (clients, vendors, admin)

- **One invoice per billing period**, not per consultant. All line items on an invoice share the same company, billing schedule (weekly, biweekly, semi-monthly, monthly), billing period and payment terms. Anything that differs becomes a separate invoice. Departments (Delivery, Managed Services, …) can also be split.
- **Invoice fields:** auto-generated invoice number (meant to match QuickBooks), customizable name (e.g. "CC November 2026 Delivery Consultants Invoice"), company, billing period, invoice date, total, payment terms, due date, status. Name and number are both searchable.
- **Line items:** consultant, end client, project, billing period, approved hours, hourly rate, amount. The recipient (e.g. Deloitte), end client (Goldman Sachs) and project (AI Wealth Manager) are shown separately.
- **Client account → Invoices tab** (bill rates) and **vendor account → Invoices tab** (pay rates, billed to Cloud Club): read-only list, search, status filter, invoice detail with line items. Vendors never see bill rates or margin.
- **Admin → Invoices:** client and vendor invoices together; rename, edit the QuickBooks number (frozen once issued, so splitting never renumbers others), split selected lines into a new invoice, or move lines to another invoice. Moves are blocked, with the reason, when billing period, schedule or payment terms differ.

## Update: vendor banking details

Vendor account → Company → Bank details. Fields: bank name*, account holder name (read-only, filled from the registered legal company name), bank street address*, city*, state/province*, postal code*, country*, account type*, routing number (required for US banks; 9 digits), account number*. After saving, routing and account numbers show masked (••••6789) and are never displayed again; only people with the "Bank details" permission (the account admin by default) can view or change them. Leaving the number fields blank when editing keeps the saved ones.

## Update: vendor project Documents & Agreements

Vendor account → Projects: each project has a **Documents & Agreements** button next to Hours (highlighted with "N to sign" when something is waiting). It opens a page with: a Deal → Interview → Signatures tracker; **Project agreements** (SOW, subcontractor agreement, extensions, amendments, change orders) and **Consultant-specific paperwork** (assignment addendum, rate confirmation per consultant) kept separate; status per document (Signed, Awaiting your signature, Awaiting Cloud Club); download, earlier signed versions, and Review & sign (type your name + agree). Only the account admin can sign. Vendors only see paperwork between their company and Cloud Club, never Cloud Club–client agreements.

## Update: Documents & Compliance (vendors and independent C2C contractors)

- **Vendor account → Documents & Compliance** (new tab; only for people with the "Documents & compliance" permission, the account admin by default). Company-level agreements (master subcontractor agreement, NDA), tax form (W-9 upload/replace), and Insurance & Compliance. Project-specific paperwork stays under Projects. Not for individual W-2 consultants.
- **Insurance:** asks "Does your company have W-2 employees?". Coverages: Commercial General Liability ($1M/$2M), Professional Liability E&O ($1M), Workers' Compensation (Not applicable if no W-2 employees, subject to applicable law), Employer's Liability ($1M, confirmed against the governing agreement). Each shows required minimum, carrier, policy number, limits, effective/expiration dates and a status: Missing, Pending review, Verified, Insufficient coverage, Expiring soon (30 days), Expired, Not applicable. OSU Solutions LLC must be named additional insured (CGL). Upload / view / replace the Certificate of Insurance; download the insurance requirements. COI can be uploaded later and never blocks consultant invitations; valid insurance must be on file before services begin.
- **Admin → Compliance:** all vendors with overall status (Compliant only when every applicable coverage is verified and current), certificate, W-2 answer, next expiry and W-9. The drawer lets Cloud Club enter carrier, policy, limits, dates and the additional-insured check per coverage, then Verify, mark Insufficient, or request a correction, and request an updated certificate. Verifying is blocked when limits are below the minimum, the policy is expired, or the additional insured isn't named. Reminders at 30/15/7 days are shown as planned (not sent in the prototype).
- Admin and vendor share the same saved data in the prototype, so a review in admin shows up in the vendor's tab.

## Update: Forms & Compliance (replaces "Documents & Compliance")

One tab for vendors, independent C2C contractors and individual 1099 contractors; the rows depend on account type:

| Document | Vendor | C2C | 1099 individual | How often |
|---|---|---|---|---|
| Subcontractor agreement (version per type) | Yes | Yes | Yes | First engagement, valid until replaced; can be signed early |
| SOW | Yes | Yes | Yes | Every engagement (also under Projects) |
| W-9 (W-8 for foreign payees) | Yes | Yes | Yes | Each calendar year with an active engagement; update if tax info changes |
| 1099-NEC | No | No | When required | Annually, issued by Cloud Club (downloads by tax year; not signed). Never applies to vendors; rare, individuals only |
| Required insurance | Yes | Yes | No | On expiration |
| Bank details | Yes | Yes | Yes | Initially or on change |

- The page shows **Outstanding actions** (including upcoming insurance expirations), the status table, agreements, SOWs/extensions/change orders, W-9 by year, 1099-NEC by tax year, insurance, and bank details. Nothing here blocks registration or consultant invitations, but items must be done before an engagement starts or a payment is made. Vendor-managed consultants don't complete the vendor's company-level forms.
- **Bank details:** until verified they can be edited. Once Cloud Club verifies them they can't be edited directly: the vendor submits a change request (new details + reason) and books a verification call; Cloud Club approves or rejects after the call, and only then do the new details take effect.
- **Admin → Forms & Compliance:** per vendor, review the agreement status, verify or reject the W-9 (with a note), issue 1099-NEC forms, verify bank details, approve/reject bank change requests (approval requires confirming the verification call), and verify insurance coverage. "Open items" shows what is waiting.
- The prototype has no separate C2C or 1099 account types yet, so demo vendors get a "view as" switch on the page; a real signed-up account uses its stored account type.

## Update: Forms & Compliance hardening

- **Legal-name change** resets bank verification and sends the W-9 and insurance back to review; admin sees a "Legal name changed" open item until re-verified.
- **Bank change requests** record who submitted them. The admin drawer tells the admin to call the number already on file (the one before any recent change), warns when the number typed in the request differs, and flags a recently changed account phone.
- **Bank access** (page card, request, cancel) needs the "Bank details" permission, not just Forms & compliance.
- **Signing** needs the Forms & compliance permission, and the typed name must match the signed-in user; the signer's name and email are recorded.
- **W-9** is only "Missing" when the company has an engagement active in the current calendar year; otherwise "Not due yet" (can still upload early).
- **Insurance renewal:** uploading a new certificate keeps current verified coverage valid and flags "Renewal to review" for admin; only coverages that were insufficient or expired go back to pending.
- **Records are keyed by a stable account ID**, not the company name, so renames can't orphan or collide records.

## Roles and responsibilities (decided with Cloud Club)

- **Hours:** the consultant logs their own hours. Vendors can only view them and send "log your hours" reminders. Authorised Cloud Club representatives can log or correct hours on a consultant's behalf in the admin portal (Hours page); each change records who, when, the previous value and a required reason.
- **Offers:** the consultant accepts or declines and sees all engagement details; the rate is shown only if the vendor enabled rate visibility. The vendor receives the commercial terms and signs the contract paperwork. Both are notified at each step.
- **Interviews:** the consultant accepts or declines. The vendor sees a separate Interviews page with statuses but cannot respond on the consultant's behalf.
- **Profiles:** a vendor can upload a resume and populate a consultant's profile; the consultant must review and confirm before becoming discoverable. Consultants keep their own login. Vendors keep control of commercial details (rate, rate visibility).
- **Invoices:** generated by Cloud Club from approved hours. Vendor-uploaded invoices are a later feature.
- **Multiple roles:** one person can be a consultant, vendor admin and (later) a client with the same login. Vendors hiring through Cloud Club is future functionality.
- **Client team:** clients get a Team page like vendors: invite colleagues and assign roles (Admin, Hiring manager, Hours approver, Finance & legal, Viewer). Vendor accounts remain invite-only and are created only through a Cloud Club invitation.
- **SOW signing:** for a vendor-placed consultant only the vendor signs the SOW (Cloud Club countersigns); the consultant does not sign.
- **1099-NEC:** applies only to individual 1099 contractors, rarely, and never to vendors or C2C companies. The vendor and C2C accounts show no 1099-NEC row, and the admin vendor drawer has no 1099 issuing.
- **Workers' compensation:** when a vendor answers "no W-2 employees", Workers' Compensation is Not applicable by default. Employer's Liability stays required. Admins have no override.
- **Enforcement:** missing forms or insurance never block an engagement from starting or a payment going out. They only show warnings, outstanding actions and statuses.

## Update: Hours across all portals
- Same status colours everywhere: **green** Approved, **amber** Submitted / Awaiting approval, **gray** Draft / Not submitted, **red** Rejected / Needs correction. Client and vendor weekly cards carry a subtle matching accent; consultant and admin use the same coloured status labels.
- Entries show the consultant's **work description and notes**. A rejected week shows the client's **rejection note**; the consultant corrects and resubmits.
- Monthly totals count only hours inside the selected calendar month (a week that spans two months shows its full total on the card, but only the in-month days count toward the monthly summary).
- **Reminders** for missing hours: vendors (Hours, for weeks still being logged or with no hours) and Cloud Club admins (Hours, for not-submitted weeks). **Logging and editing** hours stays with the consultant and authorised Cloud Club representatives; vendors and clients are read-only.


## Update: Invoice filters and table styling (Client, Vendor, Cloud Club Admin)
- **Filters button** next to the search bar; search and the status tabs are unchanged. Filters combine, show as removable chips, and have **Clear all**.
- **Billing period:** All time, Month, Quarter, Year, Previous years, or a custom date range. An invoice matches when its billing period overlaps the range.
- **Consultant, Client / end client, Project:** these match on a single line item, so a consolidated invoice is returned when any one of its lines matches. The client filter is hidden when there is only one client. Each portal lists only the consultants, clients and projects its role is allowed to see; Admin sees everything.
- **Status:** Pending approval, Issued, Overdue, Paid. Status is shared with the status tabs. **Overdue** means issued and past its due date, and counts toward Awaiting payment.
- **Summary cards** follow the selected period and the consultant, client and project filters (not the status tab) and show the period in their labels.
- **Visual:** table rows alternate white and light gray in every portal (a matching shade in dark mode). Status colours are the same everywhere: green Paid, blue Issued, amber Pending approval, red Overdue. Invoice summary cards carry a subtle colour edge.


## Update: Invoices & Payments (one tab, Client, Vendor and Consultant)
- **One tab** named **Invoices & Payments** replaces the separate Invoices and Payments tabs (the vendor's Payments tab is gone; the client's and consultant's tabs are renamed). The Invoices layout, filters (vendor and client; the consultant gets period, client, project and status) and consolidated line items stay.
- **Next expected payment** banner at the top: amount, date and number of invoices. For the client it reads **Next payment due**. Overdue amounts show as a red tag. The vendor sees the bank account only with the bank permission, and the "Bank details" shortcut only with that permission.
- **Summary cards:** Total invoiced, Paid / Received to date, Awaiting payment (with the overdue amount) and Pending approval (consultant: Billable hours). They follow the period, consultant, client and project filters.
- **Payment date column:** the actual date for paid invoices ("Received" / "Paid"), otherwise the expected date, with the balance shown for part-paid invoices and a red "Overdue" note.
- **Payment history** below the table lists each payment with the invoice(s) it was applied to.
- **Invoice detail:** the consultant and project breakdown, plus a Payments section with paid to date, balance, and every payment applied, including **partial payments** and **one payment covering several invoices**.
- **Permissions:** the client sees what it pays Cloud Club (bill rates), the vendor sees pay rates and what Cloud Club pays, and the consultant sees only their own invoices (the pay rate is hidden for C2C consultants). Margin is never shown.
- **Demo data:** payments, partial payments and overdue invoices are generated by fixed rules from the invoices and are not shared between portals.

### Update: Invoices & Payments in the Cloud Club Admin portal
- The Admin **Invoices** tab is now **Invoices & Payments**, matching the Client, Vendor and Consultant portals.
- Two banners: next expected payment from clients and next payment to vendors, each with its overdue amount.
- Summary cards show billed and received (clients), owed and paid (vendors), pending approval, and awaiting payment with overdue underneath.
- The table keeps the filters and adds a Payment date column (actual date when paid, otherwise expected, with the balance left on partial payments).
- A Payment history card lists each payment as received from a client or paid to a vendor, including partial payments and payments covering several invoices.
- The invoice drawer adds paid or received to date, balance, payment status and a Payments table. Renaming, renumbering and moving line items are unchanged.
- Payment data is demo data generated by fixed rules.

### Update: Vendor Forms & Compliance review
- **Outstanding actions** lists every open item with a status label: unsigned agreements and SOWs, a missing W-9 (or W-8), insurance that is insufficient, expired or missing a certificate, additional insured not verified, and upcoming expirations. Most urgent first.
- **SOWs** show consultant, end client and project name on every row.
- **Insurance** shows each coverage as two panels: Required (neutral blue-grey) and On your certificate (carrier, policy, limits, period, expiry), tinted green, amber or red by status. Limits below the requirement are flagged in red.
- **Additional insured:** Commercial General Liability shows whether Cloud Club (OSU Solutions LLC) is named as additional insured. If it is not, the coverage becomes Insufficient coverage and appears in Outstanding actions.
- The existing layout and status labels are unchanged.

### Update: Bank details change request
- Routing and account fields accept letters and numbers, so IBANs, SWIFT/BIC codes and sort codes work. Spaces and hyphens are ignored. US accounts still need a 9-digit routing number (ACH) and a 6–17 digit account number. International accounts take 6–34 letters or numbers, with an optional 4–20 character bank code.
- The preferred date, time window and phone fields are replaced by a **Schedule verification video call** button that opens the booking calendar (https://calendly.com/huntersharf). **Confirm this booking URL before release.** It is one constant in the code, `BANK_CALL_URL`.
- The request stays **pending** until Cloud Club verifies and approves it. The vendor's current details stay active meanwhile, and the pending banner keeps the schedule button and Cancel request.
- Admin approval now asks the reviewer to confirm they verified the change on a video call. The warning about a recently changed account phone number is kept.

## Update: Admin dashboard account-type filter
- Overview has a filter bar: **Overall** (default), **Clients**, **Candidates**, **Vendors**. Choosing Clients adds a second row: **All clients**, **End clients**, **Professional services / consulting firms**.
- The filter drives the whole page: greeting line, stat cards, New sign-ups chart and legend, Search activity, Sign-up funnel (invited, signed up, onboarded, ran a search; vendors skip the search step), What people are searching for, Needs attention (stale invites and stalled onboarding) and Latest searches.
- Vendors don't run searches, so the Vendors view shows a Pending invitations card instead of Searches run.
- Demo data: Vantage Capital and Ironwood Advisory Group (new) count as professional services firms; other clients are end clients. Date range filter (week, month, quarter, year, all time, custom) is the optional recommendation and isn't built yet.
- **Date range filter:** a Period selector sits at the right of the filter bar: All time (default), Last 7 days, Last 30 days, Last 90 days, Last 12 months, Custom range (From / To dates, either can be left empty). It combines with the account-type filter and applies to the greeting, stat cards, charts, funnel (invites sent and accounts joined in the range), searches, Needs attention and Latest searches. The charts still show the last five weeks, counting only data inside the range.

## Update: Admin Candidates, C2C and assignment-based access
- **Candidates opens as an individual list** (List is the default, Nested is kept as the alternative). Columns lead with what matters for matching: role, products/software, experience, industry, location, target rate, availability, capacity and the colour-coded status. The vendor or contracting corporation is secondary, shown as one small line under the candidate's name.
- **Tabs:** All candidates, Vendor (renamed from With a vendor), Independent contractor (C2C), 1099, In process (interviewing, shortlisted, offer out or paperwork pending) and Active consultants (working on a Cloud Club project today).
- **C2C vs vendor vs 1099:** C2C consultants run their own Cloud Club account but contract through their own company (for example John Doe through XYZ Corp), with no vendor administrator or Vendor Portal account. The profile shows the contracting entity with its W-9, insurance, bank details and agreement status. Contracts and payments go to that corporation. 1099 consultants contract as individuals. Vendor-managed consultants are represented by a vendor. C2C is about 99% of real consultants; the demo data is deliberately mixed so every tab has records.
- **Combinable filters:** product/software, job title/role, industry, location, work authorization, availability and capacity (all multi-select), plus rate min/max and years of experience min/max, with Clear all. No candidate-type, vendor or rep filters.
- **Active consultants tab:** client, end client, project, start/end dates, weekly hours, remaining capacity and assigned Cloud Club rep. Remaining capacity = weekly capacity minus hours on active engagements.
- **Assignment-based access:** every consultant, client and vendor has an assigned Cloud Club rep. Super Admin (Hunter) sees everything. Reps (Kevin, Bharath) see only their assigned consultants, clients, vendors, offers, invitations and engagements, and the Overview, Hours, Invoices and Compliance pages follow. A Viewing as switcher in the sidebar demos this. Only a Super Admin can reassign a rep, from the Cloud Club rep row in a record's drawer.
- **To confirm:** a general talent-pool view that lets reps search all candidates for matching (without seeing assigned-only details) is proposed but not built. Hours and Invoices demo data isn't linked to the people records, so those pages scope by a demo rule rather than real assignments.

- **Candidates pagination:** the List view and the Active consultants table are paginated (rows per page 5 / 10 / 25, previous/next, "x–y of n"). The page resets to 1 when the tab, search, filters or "Viewing as" change. Nested view is not paginated.

## Update: Admin profile details and account management (all user types)

- **Wider panel + full page:** the candidate, client and vendor slide-out opens at about 58% of the screen. An expand button turns it into a full page with details on the left and activities, audit history and account actions on the right.
- **Edit profile:** authorized staff (Super Admin, or the assigned rep) can edit name, phone, role/title, company, and for candidates location, experience, target rate, work authorization, availability, available-from note, capacity (0–40 hrs/week) and the contracting entity for C2C. Email is the sign-in identity and is not editable here. Every edit is written to the audit history.
- **Log in as user:** available for candidates, clients and vendors (not suspended accounts; assigned rep or Super Admin only). A reason is required. A sticky banner shows who you are logged in as, who started it, the reason and a "Return to Admin Portal" button. Signing agreements and changing or bypassing bank verification are disabled. Start and end of each session are recorded in the audit history.
- **Activities:** replaces the single admin notes field on people. Staff log notes, calls, emails and meetings with subject, details, date/time and employee; shown newest first with filters for All / Notes / Calls / Emails / Meetings. Logging is manual; emails sent from the portal are added automatically. Visible to authorized internal staff only. Existing notes were migrated as one note each. Offers still have their own notes field.
- **Demo only:** the "logged in as" view is a simple preview built from the demo data, not the real portals. Production needs real impersonation sessions with server-side enforcement of the blocked actions. Activities, edits and audit entries are stored in the browser (localStorage).
- **Login as user is hidden for now:** the button is removed from candidate, client and vendor profiles. The feature (reason prompt, banner, audit entries) is still in the code and can be switched back on.

## Update: Clients & Prospects

- **Definitions:** a **client** has, or previously had, a consultant engaged through Cloud Club. A **prospect** is a registered company with no engagement yet. It becomes a client when its first engagement begins, and former clients stay clients. **Leads** (companies marketed to or contacted that have not registered) are not part of this page.
- **Open decision (not a launch requirement):** discuss with Bharath whether outbound prospecting, leads and marketing are managed in Cloud Club or in Salesforce.
- **Tabs:** All, Clients, Prospects, Active clients (currently engaged), In process (open requirements, interviews, shortlists, offers or pending engagements). A **Type** filter sits below: All types, End clients, Professional services / consulting firms. Counts follow the type filter. The nested company → consultant layout is kept, with a type tag and a relationship tag (Active client, Former client, Prospect) on each company. List view adds Type and Relationship columns.
- **Client profile page:** opens in the page like candidates (not a side panel). Company details, contacts, current engagements, past engagements, hiring pipeline (interviews and shortlists), offers and search history. Each consultant and offer is clickable (an offer opens its panel over the page, and closing it returns to the client). Edit profile, Email, Activities, Audit history and Suspend are included. Login as user is hidden for now.
- **Demo data:** a few past and current engagements were added so every tab has records. Some engagement details (rate, hours, dates) come from the offers, and the added ones carry their own.

## Update: Client search management (admin) — critical launch requirement

Cloud Club staff can create and manage searches on behalf of clients who email or call with requirements. Admin portal → **Searches** (new nav item, between Clients and Vendors).

**Creating a search**
- **New search** takes: client (a registered company, or *Not registered yet (new prospect)* with company, contact name and email), the contacts to notify, how the request arrived (email or phone call), title*, role*, key skills*, rate range, start date, duration, location and the client's notes.
- Saved as a private **draft**. Only Cloud Club staff can see it. Nothing is shared until it is published.
- Searches for unregistered prospects can be built and saved as drafts. When the client signs up, **Link to client** attaches the search to their account. Publishing is blocked until then ("Link client to publish").
- Self-service searches that clients create themselves also appear in the list (source: Self-service), so staff can add to them. Both the high-touch and the self-service workflow use the same results screen.

**Reviewing and refining results**
- AI matches are added automatically on creation (skills and role overlap, with a match %).
- **Add from talent pool**: staff can add any consultant from the full talent pool, including people the AI did not match. Each one is labelled *Added by Cloud Club* and appears alongside the AI matches.
- **Remove** any result before sharing, **reorder** with the up/down arrows (this is the priority order the client sees), and add a short **fit note** per consultant ("Why they fit", shown to the client).

**Publishing and notifying**
- **Publish & notify** emails the selected contacts and sends an in-app notification. A *Notifications sent* log on the search records what was sent, when and to whom, and each publish is written to the client's audit history.
- After publishing, any change (add, remove, reorder, edited note or details) marks the search **Update ready**. **Share update & notify** sends the new set to the client's contacts.
- Clients then review candidates and request interviews in the client portal. Cloud Club continues to manage the process.

**Also in the admin portal**
- Searches list with tabs All / Drafts / Published / Not registered yet, search box, source, status and AI-vs-staff consultant counts.
- The client profile shows a **Searches** section linking to each search.

**Demo notes and limits**
- Prototype only: searches are stored in the browser (`cca_srch_v1`), and the email and in-app notifications are simulated by a confirmation message. The client portal does not yet read these searches, and the "client reviews candidates and requests interviews" step is not wired between portals.
- Everyone in the admin demo can see all searches. Assignment-based scoping for searches, and which staff are "authorized" to add from the whole talent pool, are still to be confirmed (see the open talent-pool access question).

## Update: Vendors (admin) — platform-wide profile features
The existing Vendors design is approved for now. Vendors now have the same profile features as candidates and clients:
- **Clickable records:** in the Nested view, the vendor company name opens the vendor profile (the rest of the row still expands or collapses it). Each consultant row opens the consultant, and each client chip on a consultant row opens that client. List view rows open the vendor.
- **Profile expansion:** the vendor opens in the side panel. The expand button turns it into a full page with profile details, current engagements, offers, consultants and clients served on the left, and Activities, Contact history, Audit history and Account on the right.
- **Current engagements and Offers** (new on the vendor profile): consultants from this vendor who are engaged now, and every offer involving their consultants. Each one is clickable; an offer opens its panel over the profile.
- **Editing:** name, title, company, phone, delivery team size and active bench. Email is the sign-in and isn't editable. Every edit goes to the audit history.
- **Internal activities:** notes, calls, emails and meetings, visible to authorized Cloud Club staff only.
- **Permissions:** same rules as the rest of the platform. Super Admin or the assigned rep can edit. Reps only see vendors assigned to them, and only a Super Admin can reassign the rep (side panel).
- **Log in as user:** follows the platform-wide setting, so it is hidden for vendors too while it is hidden for candidates and clients.

## Update: Offers (admin)
The existing Offers layout and status indicators are kept.
- **Row striping:** offer tables alternate white and subtle gray rows (a darker equivalent in dark mode). The same striping applies to table views in the admin, client/vendor and consultant portals, including the consultant's Offer history.
- **Tabs:** *All* is renamed **Open Offers** and shows only offers still in progress. Signed/confirmed, declined and withdrawn offers stay in their own tabs (*Signed*, *Declined / withdrawn*). The other working tabs are unchanged.
- **Filters:** Client, Consultant, Vendor (including *Independent*) and Time period (This month, This quarter, This year, All time, Custom range with from/to dates). Filters combine with each other, with the tabs and with search, and the stat cards and tab counts follow them. The time period uses the date the offer was created. *Clear filters* resets them.
- **Client and end client:** when a client places the consultant with its own client, the offer shows the end client in the table, the offer panel header, *Who's involved* and *Engagement details*. Search also matches end clients. Staff can set or change the end client when creating or editing an offer.
- **Managing offers on behalf of clients:** authorized staff can **create an offer for a client** (client, consultant, end client, dates, hours, work mode, rates with live margin, payment terms, PO), then either save it for Cloud Club review or extend it to the consultant straight away. Staff can also **record the client's signature** (paper copy, signed PDF by email, or client authorized Cloud Club to sign), edit terms, update status and withdraw. Every action is written to the offer's activity log with the staff member's name.
- **Confirmed engagements flow into Projects:** when an offer reaches *Signed · confirmed*, the engagement becomes a project for the client and consultant. It appears in **Hours** (marked "from offer OF-…") and on the client and consultant profiles as a current engagement. The offer panel links to it with *View in Hours*.
- **Permissions:** Super Admin sees every offer. A representative only sees deals where the client or the consultant is assigned to them. Their filter options, the stat cards and the clients they can create offers for are limited the same way.
- **Demo notes:** offers are stored in the browser (`cca_offers_v1`). The other portals don't read admin-created offers or projects yet.

## Update: Searches (admin) — active and historical searches
This replaces the earlier Searches notes where they differ (for example, reordering is drag and drop).
- **Tabs:** Active, Drafts, On hold, Filled, Closed and All searches. Past searches stay in their tabs with everything recorded on them.
- **Each search shows:** client and end client, role, technology, opening date, positions (and how many are filled), candidate progress (proposed, interviewing, offered, hired), target bill rate, assigned rep and status. It also shows whether Cloud Club or the client (self-service) created it.
- **Filters:** Client, Created by (Cloud Club or client) and, for Super Admins, Assigned rep. They combine with the tabs and the search box, which also matches end client and technology.
- **Managing a search** (for searches created by Cloud Club or by the client):
  - Edit the requirement: title, role, end client, positions, technology, target bill rate, duration, start, location and notes. Super Admins can also change the assigned rep.
  - Add candidates from the talent pool, remove them, and drag to set priority.
  - Each candidate has a status: Proposed, Shortlisted, Interview scheduled, Interviewed, Not selected or Withdrawn. Offered and Hired are set automatically from the linked offer.
  - Schedule, reschedule or cancel interviews, with an emailed invite.
  - Record client feedback, Cloud Club interview feedback (outcome and rating) or internal notes that only staff see.
  - Create an offer from a candidate. It is linked to the search, and the search's Offers tab lists and opens its offers.
  - Publish and notify the client, or share an update when new candidates are added or anything changes.
  - Put on hold (reason required), resume, mark filled, close (reason required) and reopen. The client can be notified of each change.
- **History:** a History tab lists every change, with who made it and when, plus each client notification. It is kept after a search is filled or closed.
- **Permissions:** a rep sees only the searches assigned to them. New searches a rep creates are assigned to that rep.
- **Demo notes:** stored in the browser (`cca_srch_v2`, reseeded with sample data). Notifications and invites are simulated. The client portal does not read these searches yet.

## Update: Projects (admin)
- **Projects tab** (between Offers and Hours). It lists one engagement per consultant per client project, with tabs for **Active**, **Ending soon** (30 days or less left), **Upcoming**, **Completed** and **All**.
- **Each row** shows:
  - the project, the client and end client;
  - the consultant and vendor (or Independent);
  - the dates and days left;
  - the current bill and pay rates with margin per hour and GPM;
  - approved hours against allocated hours;
  - the status and the assigned rep.
- **Filters:** search, client, vendor and assigned rep (the rep filter is Super Admin only).
- **Financials:**
  - Covers hours, revenue, cost, gross profit and GPM%, by consultant or by project.
  - Periods: a week, month, quarter, year, lifetime or custom range. The default is last month.
  - Actuals use approved hours at the bill and pay rate in effect on each day. Hours not yet approved and the rest of the schedule show as projections, in muted text.
- **Project page:**
  - **Header:** key facts, plus **Upload document** and **Extend or change rates**.
  - **Financials:** period tiles, a month-by-month table (Actual, Part projected, Projected) and the rate history.
  - **Documents:** MSA, SOW, subcontractor or independent contractor agreement, amendments, extensions and change orders, each with a status.
  - **Hours & approvals:** summary cards (logged, approved, awaiting approval, needs attention) and every week since the engagement started, paginated. Opens the Hours editor.
  - **Invoices & payments:** client invoices and vendor payables that include this engagement. Shows the project's share and payment status, and opens the invoice drawer.
  - **Activity:** offer, signatures, start, rate changes, extensions, hour corrections, invoices, payments and the end of the engagement.
- **Extensions and rate changes:**
  - You can extend the end date, change the bill and pay rates, or both. The new margin shows as you type.
  - Rates take effect on a date that is today or later, so hours already worked keep their original rate.
  - Saving adds an Extension or Amendment document (Draft or Awaiting signature) and updates the projections.
  - Demo invoices also apply historical rate changes. For example, a mid-month change produces two lines on the invoice.
- **Permissions:** Super Admin and Finance see every engagement. A rep sees only the deals assigned to them, along with their hours and invoices.

## Update: Hours dashboard (admin)
- Works one billing period at a time: a single week (default last week) or a calendar month (this month or last month, combining the completed weeks in it; a row takes the status of its least-advanced week). Summary cards show **Missing timesheets**, **Awaiting approval**, **Needs correction** and **Approved**. Click a card to filter by it.
- Filters: billing period, client, consultant, vendor and status, plus search. The table is paginated (5 or 10 rows per page, as on Invoices).
- Each row shows hours against the expected hours, flags corrections by Cloud Club, and has a reminder suited to its status:
  - remind the consultant to submit;
  - remind the client to approve;
  - remind the consultant to correct.
- Select rows, or select all that need action, to send **bulk reminders**. **Edit** opens the log or correct screen, which lists every week of the engagement (paginated) and audits every change.
- **Only Super Admin and Finance (Hunter, Barry) can log or correct hours.** Reps see **View** instead of **Edit**, and the editor opens read-only.

## Update: Invoice approval (admin)
- Draft client invoices and vendor payables are generated from approved hours, using each engagement's rates, billing period, schedule and payment terms. They follow the existing consolidation rules.
- A banner shows how many drafts are waiting and their totals, with **Review drafts** and **Approve all**.
- **Only Hunter (Super Admin) or Barry (Finance)** can approve. Approving a client invoice publishes it to the client's account and notifies their billing contacts. Approving a vendor payable adds it to the vendor's account and schedules payment for the due date. Other reps see the drafts but cannot approve them.
- The drawer shows who approved an invoice and when.
- **Statuses on profiles:** client profiles show **Invoices & payments** (billed, received, outstanding, overdue), vendor profiles show **Payables & payments** (owed, paid out, outstanding), and consultant profiles show the client invoices they appear on. Each lists the latest five with invoice and payment status, flags drafts waiting for Hunter or Barry, and opens the invoice in Invoices & Payments.
- Offers, Projects and Hours tables use the same pagination as Invoices.
- **Demo notes:**
  - Stored in the browser (`cca_proj_v1` for project changes and documents; invoice approvals in `cca_inv_v1`).
  - Two demo engagements were added: one completed and one upcoming.
  - One support engagement and one vendor payable are billed weekly, so drafts are always waiting.

## Update: Invoice and payment status colours (all portals)
Every Invoices & Payments table (admin, client, vendor, consultant) uses one colour per status, and the same status looks the same everywhere:
- **Paid / Received:** green
- **Partially paid:** purple. Client and vendor tables show it in place of Issued once part of an invoice has been paid.
- **Issued:** blue
- **Scheduled / Upcoming:** grey
- **Processing:** teal (consultant payments)
- **Pending approval / Awaiting approval:** amber
- **Overdue:** red

## Update: Finance dashboard, commissions and AI automations (admin)
- **Finance** (sidebar) is visible only to **Hunter Sharf and Barry Sharf**, whatever other admin permissions someone has. It has three tabs:
  - **Booked business:** revenue, contractor costs, gross profit, GPM and hours, as historical actuals (client-approved hours at the rate in effect each day) plus booked forecasts from confirmed engagements (rates, allocated hours, dates). Monthly, quarterly, yearly or a custom month range. Chart plus a period table; booked figures are amber.
  - **Projections:** kept separate from booked numbers. Adds likely business: **extensions** (engagements ending within 120 days, 3 more months at current rates), **additional resources** (open searches, rate range midpoint, 40 hrs/week) and **pipeline deals** (unsigned offers). Each has an editable chance of closing (defaults from offer stage, time to end date, or 35% for a search). Count deals **probability-weighted** or by an **inclusion threshold** (25 to 90%). Estimates are saved and can be reset.
  - **Cash flow:** opening cash and a minimum cash level; weekly (13 weeks), monthly (12), quarterly (6) or yearly (3) forecast of closing balances. Inflows: open client receivables timed by each client's payment history (days late), and future billing of booked work (month end plus payment terms). Outflows: vendor payables, independent contractor pay (15th and month end), commissions (10% of gross profit, 15th of the next month), staff payroll, software subscriptions (Salesforce, ZoomInfo, Google Workspace, QuickBooks, DocuSign) and other recurring or one-off expenses, all editable. **Scenarios:** clients pay 15 to 60 days late, pipeline deals close, extensions, additional resources, a new hire, a major expense. **Alerts** for running out of cash, dropping below the minimum, and large payments (≥ $15k) in the next 30 days. Also lists every expected payment in the next 30 days and how each client pays.
- **My commissions** replaces Finance for reps (Kevin, Bharath): their assigned deals with revenue, gross profit, GPM, commission earned and projected, plus commission payment history (paid or scheduled). No company-wide figures.
- **Settings → AI assistant:** switches for following up on missing hours, chasing outstanding approvals, pre-filling draft timesheets for consultants, and notifying consultants, clients and vendors about approvals, invoices and payments, with a log of recent automated actions (demo).
- Demo notes: stored in the browser (`cca_fin_v1`). Commission rate is 10% of gross profit. Opening cash defaults to $420,000.

### Finance dashboard layout (redesign)
- **Header banner** (all tabs): this month's revenue against last month, gross margin this year, money owed by clients (with the overdue count), cash runway against the minimum cash level, and the probability-weighted pipeline.
- **Highlights strip**: three automatic highlights on each tab.
  - Booked business: the biggest month, how far booked revenue falls ahead, and how much depends on one client.
  - Projections: share of revenue already signed, the biggest likely deal, and engagements ending within 45 days.
  - Cash flow: cash warnings, the heaviest period, and the slowest-paying client.
- **New cards**:
  - Booked business: Top clients and Most profitable engagements.
  - Projections: Where projected revenue comes from and Deals by chance of closing.
  - Cash flow: Owed by clients, grouped by how late the invoices are.
- **Scenarios card**: every scenario has a switch, and its inputs sit in a fixed column. Inputs stay visible but greyed out while the scenario is off. "Clients pay late" defaults to 30 days when switched on.
- **Weekly cash view**: covers the next 13 weeks (one quarter), the usual window for a short-term cash forecast.
- **Tables**: numbers are right-aligned.

## Update: Consultant bank details (consultant portal)

Independent C2C and 1099 consultants now follow the same bank-change rules as vendors.

- **Before verification:** the consultant can add or edit payment details directly in Settings. The card shows *Missing* or *Pending verification*.
- **After verification:** details are locked and shown as *Verified*. The only action is **Request a change**: the consultant gives a reason and the new details, and can book a verification video call (Hunter's calendar).
- **While a request is pending:** the card shows *Change pending* with the new bank and last four digits, a **Schedule verification video call** button and **Cancel request**. The current details stay active until Cloud Club approves.
- **Contract onboarding:** when bank details are verified, the "Complete details" step shows them read-only instead of asking for them again.

Demo limitation: requests are held in the consultant page only. Admin approval is not wired yet, because the admin Forms & Compliance page lists vendors only (see the cross-portal gaps).


## Update: Shared client/admin requirement entry and result sharing (December 10, 2026)

- Admin **Searches → New search** starts with company/contact selection, request source, end client and position count. Requirement entry then reuses the actual Client Portal screens: project/role basics, the four-step manual form, guided Skai, and form-with-Skai. The embedded editor hides the client sidebar and preserves the admin workspace.
- Requirement drafts autosave, can be resumed, and stay internal. Completing the requirement finds demo matches for admin review. Existing candidate status, manually added consultants and priority order are retained when refining a search. Named admin profiles, drag-and-drop priority, fit explanations, interview/feedback controls, offers and history remain available.
- **Publish & notify / Share update & notify** writes a separate client-facing snapshot. Matching client accounts automatically see the search in Searches and receive a prototype in-app notification. The snapshot preserves recommendation order. Unpublished changes remain private until shared.
- Client-facing results reuse the existing client candidate-card and profile design and the existing multi-step interview scheduler. Candidates are identified by `CC-…` before an interview is scheduled. Names/contact details become visible after admin scheduling; sending proposed interview windows alone does not reveal identity. Private admin notes, vendor/company identity and candidate contact data are excluded before scheduling.
- New client-created searches are imported into Admin Searches as self-service searches, so staff can refine and manage them using the same controls. Client interview requests are recorded for the admin to coordinate.
- For prospects without accounts, **Review email summary** previews only the requirement and match count, with no candidate information. Sending records a demo invitation and history entry. Its registration link opens the existing invite-based client onboarding. The admin can link the search to the registered client and publish the reviewed results.
- **Prototype boundary:** cross-portal exchange uses browser storage on the same web origin/browser profile. Use a local HTTP preview or the hosted site for sharing; independent `file://` pages do not provide reliable shared storage. The embedded editor also supports a parent-message handshake when opened from local files. Email delivery and matching remain simulated; this does not add a backend, production authentication or a real AI/email service.
- This update supersedes earlier statements that admin-published searches cannot appear in the client portal and that prospects can only be kept as drafts without a summary invitation.


### Update: Requirement tab and client-style admin search results

- Admin search details no longer have a separate header button to edit requirements. **Requirement** embeds the actual editable client **Job posting** form, including all four sections and the values saved through manual entry or Skai. **Save changes** updates the complete saved brief, stays on Requirement, and marks a published search as needing an update. End client, positions and representative remain in a separate Search administration section within the same tab.
- Admin candidate cards now use the client card layout and scoped client styles: avatar/name, role, match ring, availability, experience, region, skill pills, Why they fit, View more and profile/interview actions. Admin identities, priority dragging, fit-note editing, statuses, feedback and offers remain available.
- **Cards / Compare table** switches between that layout and the client's side-by-side comparison design, including scrolling, best-in-row highlighting and **Show differences only**. View changes retain recommendation order.
