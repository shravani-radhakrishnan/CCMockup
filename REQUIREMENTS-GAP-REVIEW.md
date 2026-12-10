# Cloud Club — Requirements Gap Review

Review date: December 10, 2026

## Scope and evidence

Compared **Cloud Club – Vendor & Admin Portal Requirements (1).md** with the local application in this repository: `admin-portal.html`, `client-portal.html` (also contains the vendor workspace), `consultant-portal.html`, and `vendor-portal.html`.

This is a source-code review, supported by the repository's `PLATFORM-FUNCTIONALITY.md`. It is not a browser acceptance test or a review of another deployed application/backend. References to implementation below apply only to this repository. Requirements in the supplied document are review criteria, not authorization to change the application.

**Confirmed gaps** below have identifiable implementation evidence. **Questions** are separate and are not counted as confirmed missing features. No application code was changed.

## Confirmed gaps

### G1. Admin-created searches are not connected to the client portal

**Requirement:** “Client Search Management – Critical Launch Requirement” requires Cloud Club to create/refine searches, publish them, notify client contacts, and let clients review the recommendations and request interviews.

**Present:** Admin search creation, drafts, candidate management, publishing controls and notification history.

**Missing:** The client portal does not read admin-created searches. Publishing does not complete the client review/interview-request workflow across portals. Notification delivery is simulated.

**Evidence:** [Search integration limitation](PLATFORM-FUNCTIONALITY.md#update-client-search-management-admin--critical-launch-requirement) and [current Searches implementation notes](PLATFORM-FUNCTIONALITY.md#update-searches-admin--active-and-historical-searches). The latter update implements assignment scoping; the older statement that all admins see all searches should not be used as a current gap.

### G2. Independent C2C and individual 1099 users lack the equivalent ongoing compliance workflow in their consultant portal

**Requirement:** “Forms & Compliance” requires a dedicated account-type-specific tab for vendors, independent C2C contractors and individual 1099 contractors. This includes applicable agreements, SOWs, annual tax forms, insurance, banking, outstanding actions and historical documents. Independent C2C users do not require a separate Vendor Portal account.

**Present:** The vendor workspace contains a comprehensive Forms & Compliance page and account-type variants. The consultant portal captures C2C company information and includes some offer-specific document onboarding.

**Missing:** The independent consultant portal does not expose the equivalent dedicated, ongoing Forms & Compliance workflow. The vendor page's demo account-type switch does not provide this workflow to an independent consultant in their own portal.

**Evidence:** `client-portal.html`: `ACCT`, `acctType`, `compDocs`, `fcItems` (around line 16286). `consultant-portal.html`: company information around line 7010 and offer-specific document onboarding around lines 7344–7345. See also [Forms & Compliance implementation notes](PLATFORM-FUNCTIONALITY.md#update-forms--compliance-replaces-documents--compliance).

### G3. Consultant banking can be edited directly without the required verified-account change process

**Requirement:** “Bank Details” applies to all three account types. Once verified, details cannot be edited directly. A change request, verification video call and Cloud Club approval are required before changes take effect.

**Present:** Vendor bank change requests include pending status, video-call scheduling and admin approval.

**Missing:** The consultant portal's payment-details form directly saves bank, address, account and routing fields. This save path has no verified-account lock, pending change request or video-call approval step. It does not implement the required process for independent C2C and individual 1099 accounts.

**Evidence:** `consultant-portal.html`, `case 'bank'` form around line 7332 and save handler around line 7425. The save handler directly assigns `S.payd` and displays “Payment details saved”.

### G4. Named Cloud Club representatives cannot log or correct hours

**Requirement:** The Hours clarification explicitly allows authorized Cloud Club representatives, including Hunter, Kevin and Bharath, to log or correct consultant hours.

**Present:** Admin timesheet editing, correction reasons and audit information.

**Missing / mismatch:** Current permission logic permits only the demo roles with `ME.all`—Hunter and Barry—to edit hours. Kevin and Bharath receive view-only access. There is no separate authorization setting granting them the requested capability.

**Evidence:** `admin-portal.html`: `REPS` around line 864; `CANHR = () => !!ME.all` around line 1671; disabled inputs/read-only message around lines 1729–1730; save guard around line 2634.

### G5. Admin monthly hours are calculated from whole weeks instead of calendar-month dates

**Requirement:** “Hours Tab – All Portals” states that monthly totals must count only hours inside the selected calendar month.

**Present:** The admin Hours dashboard supports current/previous calendar-month selection.

**Missing / mismatch:** `hoursDash()` selects weeks whose Monday belongs to the selected month and sums their entire weekly hours. It does not clip hours to month boundaries. This can omit days at the start of the month and include days in the following month.

**Evidence:** `admin-portal.html`, `hoursDash()` around lines 1925–1932: `WKS` filters by the Monday's month; `g.h` sums `w.g.h` for whole weeks.

**Example:** November 30, 2026 is a Monday. Its full weekly total is included in November even though December 1–6 belong to December. This finding concerns the admin monthly dashboard; it does not assert that every portal has the same calculation defect.

### G6. Admin offers and confirmed engagements do not update the other portals

**Requirement:** Offers should lead to confirmed engagements in Projects. Related hours, invoices/payment statuses and profile records must reflect those engagements in the relevant accounts.

**Present:** Admin offers can be confirmed and appear in admin Projects/Hours/profile views.

**Missing:** Admin-created offers and engagements are not consumed by the other portals. The complete shared lifecycle is not implemented across admin, client, vendor and consultant accounts.

**Evidence:** [Offers implementation notes](PLATFORM-FUNCTIONALITY.md#update-offers-admin), explicitly stating that other portals do not read admin-created offers or projects. [Known integration gaps](PLATFORM-FUNCTIONALITY.md#7-known-gaps-and-open-decisions) also documents separate portal data.

### G7. Vendor availability changes do not reach consultant profiles or matching

**Requirement:** “Vendor Portal – Consultants Tab” allows vendors to update available start date and hours per week, and requires those changes to appear in consultant profiles and matching.

**Present:** Vendor availability editor and vendor-side profile display.

**Missing:** Changes are saved in vendor-specific browser storage. The consultant portal and matching do not receive those updates, despite the editor's helper text saying they do.

**Evidence:** `client-portal.html`: `AVK` / `AV` around lines 15543–15544; `availModal()` around line 15560; `avsave` around line 16463. [Vendor consultant implementation notes](PLATFORM-FUNCTIONALITY.md#52-dashboard-consultant-roster) explicitly confirm this limitation.

## Implemented UI with incomplete real service behavior

These are confirmed prototype limitations. Whether real service integration belongs in the scope of this mockup review is a question for you; they should not be confused with missing screens.

| Requirement | Present | Missing real behavior | Evidence |
| --- | --- | --- | --- |
| Send notifications, interview invitations and missing-hours reminders | Buttons, status changes and activity/notification logs | Actual delivery is simulated | `PLATFORM-FUNCTIONALITY.md`, prototype note and Searches demo notes |
| Sign, view and download actual agreements, certificates and tax documents | Signing/review screens and document actions | The repository documents simulated signatures/downloads rather than a complete real document service | `PLATFORM-FUNCTIONALITY.md`, prototype note |
| Publish invoices and track/issue payments across relevant accounts | Approval screens, payment summaries and histories | Cross-portal publication and actual payment processing are simulated/disconnected | `PLATFORM-FUNCTIONALITY.md`, Invoice approval and Invoices & Payments demo notes |

## Questions requiring your answer — not counted as confirmed gaps

### Q1. Which application and completion standard should this audit cover?

I reviewed this **Mockup repository**. Should the final acceptance checklist cover only the clickable prototype, or also require real backend, email, file storage, signatures and payment integrations? If you intended a different application, please identify its repository or URL.

### Q2. Should “Log in as User” be available now?

**Document requirement:** Available for candidates, clients and vendors, with permission controls, a visible banner, return to admin and audit history.

**Current state:** Hidden from profile actions. Remaining code displays an admin-side preview rather than the actual portal session. This is explicitly documented as hidden “for now”.

**Question:** Was hiding it an approved change after this requirements document, or should it be restored and completed?

**Evidence:** `PLATFORM-FUNCTIONALITY.md`, “Update: Admin profile details and account management”; `admin-portal.html`, `impModal()` and `impShell()` around lines 923–943.

### Q3. Are vendor hiring tools required in the current release?

The document calls vendor demand-side hiring future functionality, but question 13 also approves Search, Saved Talent and an Interview panel.

**Question:** Are vendor Search and Saved Talent required now, or deferred? Vendor visibility into interviews for their own supplied consultants is a separate requirement.

### Q4. What is required now for multiple roles under one login?

The document says a person can be both consultant and vendor admin, and eventually a client. The code has portal/account-type selection, but that alone does not establish a complete shared identity/membership implementation.

**Question:** Must the current prototype demonstrate switching between a consultant profile and vendor-admin workspace using one identity? Which combinations are required now?

### Q5. Is manual QuickBooks invoice-number alignment sufficient?

**Document requirement:** Invoice numbers should match the corresponding QuickBooks invoice.

**Current state:** Admins can edit invoice numbers; issued numbers are preserved. This supports manual matching. The document does not explicitly require automatic QuickBooks synchronization.

**Question:** Is manual alignment acceptable, or is a QuickBooks integration required? Automatic synchronization is not counted as a confirmed missing requirement.

### Q6. Is Hunter's calendar URL confirmed?

The code uses `https://calendly.com/huntersharf`, matching the document. The document explicitly says to confirm the booking URL before release.

**Question:** Is that the correct video-verification booking URL? I have not assumed the generic calendar link is wrong.

## Requirements that should not be treated as missing launch work

The supplied document explicitly defers or leaves open:

- Vendor-uploaded invoices associated with Cloud Club invoices.
- Automated insurance verification and renewal reminders.
- Full analytics and user activity dashboards; collecting launch activity is described as desirable.
- Broader finance forecasting, representative commissions and eventual AI automation.
- The Cloud Club versus Salesforce decision for lead management and broader financial functions.
- Continued access to full Saved Talent profiles after interviews/nonconfidential disclosure.

A future label does not establish whether a prototype screen already exists; it means absence should not automatically become a launch defect.

## Clarifications in the document that affect acceptance

- The explicit enforcement answer says missing forms or insurance **must not block** engagement starts or payments. Earlier text says documentation must be completed beforehand. These statements differ; the report does not flag absent blocking as a gap.
- Workers' Compensation defaults to Not applicable when there are no W-2 employees. Employer's Liability does not automatically become Not applicable for that reason.
- 1099-NEC applies only to individual contractors according to the later clarification, never vendors or C2C companies.
- Vendors view hours and send reminders; they do not submit/edit hours or accept interviews/offers for consultants.
- Only the vendor signs the vendor-side SOW for a vendor-placed consultant; the consultant does not sign it.

## Review limits

No percentage-complete estimate is provided. No claim is made that the remaining requirements have passed end-to-end testing. Embedded reference images were not visually audited. This report identifies source-confirmed gaps and explicitly separates unanswered scope decisions.
