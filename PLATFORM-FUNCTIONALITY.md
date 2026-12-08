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
- **Saved talent:** consultants bookmarked from results.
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
| 1099-NEC | If applicable | If applicable | When required | Annually, issued by Cloud Club (downloads by tax year; not signed) |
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
