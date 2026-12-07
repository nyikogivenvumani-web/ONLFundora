# Fundora: Implementation Plan (MVP)

**Based on:** Fundora PRD v0.0 and the team's decisions recorded on 2 Dec 2026
**Scope:** Full MVP as listed in PRD §8, plus the scope the team added (API integration, AI funding recommendations, SMS/WhatsApp notifications)
**Format:** Sequence and dependencies only. No dates, durations or team sizing.
**Status:** Draft v0.6

### Changes from v0.5
- R-06 (SMS/WhatsApp), R-07 (API details) and R-08b (Auth0 Free plan fit) were decided on 7 Dec 2026 and are recorded in Section 3.2.
- R-04 (owners) will be discussed by the team on 7 Dec. R-05b (incubator partner) will be decided in January. R-10 (legal reviewer) is being worked on.

### Earlier changes (v0.5)
- The **scoring system was removed from the MVP** (5 Dec 2026 request) and is deferred to the next version. Submission is now blocked only by the four blocking outcomes. Nothing about scoring has been designed for the later version.

### Earlier changes (v0.4)
- Most of the open items R-01 to R-11 were answered on 5 Dec 2026 and are recorded in Section 3.2.
- Still open: owners, the incubator partner's name, SMS/WhatsApp provider, API details, database operations and key management, the legal reviewer, and what is embedded. See Section 3.3.

---

## 1. Scope

### In scope

**SME Portal:** registration and authentication; business profiles (registered and unregistered businesses); document upload; funding opportunity listings (onboarded institutions only); AI funding recommendations; application creation; OCR; verification; AI-assisted feedback; submission control with the 4-slot limit; application tracking; self-service account deletion.

**Funding Institution Portal:** authentication and roles; institutional profiles; opportunity and requirement management; application viewing (ready flag and requirement checklist result); human review of flagged items; status management; basic analytics.

**Direct API integration (Option B):** REST submission endpoints, document transfer, status synchronisation, webhooks, authentication, monitoring, error handling and retries.

**Fundora 4.0:** authentication and tiered admin roles; user management; institution management; requirement approval; application monitoring; basic analytics; impact reporting; audit logs.

**AI infrastructure:** OCR, document classification, structured verification rules, LLM-based extraction, analysis and feedback, requirement retrieval, recommendations.

**Cross-cutting (PRD §6):** security, POPIA-aligned design, audit logging, encryption, backups, consent, incident monitoring.

### Out of MVP
A readiness score (weighted checklist with a pass mark) is deferred to the next version.

Advanced bank integrations, automated disbursement, advanced fraud detection, predictive analytics, and the other future items in PRD §10. Native mobile apps and multilingual support are also out (English-only, responsive web).

---

## 2. Decision Log

### 2.1 Product decisions

| ID | Decision |
|----|----------|
| D-01 / D-06 | A business has **4 submission slots**. A slot is used **only when an application is submitted** to an institution. Each used slot **restores 3 months after that submission**. A slot never comes back early, even if the application is withdrawn or rejected. **One application can go to up to 4 institutions**, each using one slot. |
| D-02 | AI funding opportunity recommendations are **in the MVP**. |
| D-03 | Institutions see the **ready flag and the requirement checklist result**, with no AI-written text. (A readiness score was added on 4 Dec 2026 and removed again from the MVP; scoring is deferred to the next version.) |
| D-04 | Fundora 4.0 uses **tiered roles**: super admin, compliance/auditor, analyst (read-only). |
| D-05 | Disbursement is **display only**. Institutions mark money as sent through the portal or API; Fundora never handles money. |
| Q-01 | API integration (Option B) is **in the MVP**. |
| Q-02 | Applications are delivered **to onboarded institutions only**. |
| Q-03 | The **PRD §5 lifecycle (13 steps)** is the canonical status model. |
| Q-04 | **Unregistered businesses are supported** in the MVP. |
| Q-05 | Funding requirements are authored by **both** institutions and Fundora admins; Fundora approves before they go live. |
| Q-06 | **Human review of uncertain cases is done by the institution.** |
| Q-07 | If a requirement needs manual verification, the SME **can still submit**, and the item is **flagged for the institution**. |
| Q-08 | Upload/OCR formats: text PDF, scanned PDF, JPG/PNG photos, Word and Excel files. |
| Q-09 | Notification channels: email, in-app, SMS/WhatsApp, and webhooks to institutions. |
| Q-10 | Data is **kept until deletion** (no automatic expiry). Account deletion is **self-service**. |
| Q-11 | **English only, responsive web.** |
| Q-12 | Institutions can define **free-form custom document categories**. |
| Q-13 | "Funding disbursed, where verified" in reports means **institution-reported** as Disbursed. |

### 2.2 Technical decisions

| ID | Decision |
|----|----------|
| T-01 | Hosting on **AWS, Cape Town (af-south-1)** |
| T-02 | OCR: **open source (Tesseract-style)** |
| T-03 | LLM provider: **Anthropic (Claude)** |
| T-04 | Retrieval store: **pgvector in PostgreSQL** |
| T-05 | Backend: **Node.js with Express**; database access layer: **Prisma** |
| T-06 | Authentication: **managed service, Auth0** |
| T-07 | Object storage: **AWS S3** |
| T-08 | Background jobs: **BullMQ (Redis)** |
| T-09 | Email: **AWS SES** |
| T-10 | Frontend: **one React app with role-based areas** |
| T-11 | UI: **shadcn/ui + Tailwind** |
| T-12 | CI/CD and infrastructure: **GitHub Actions + Terraform** |
| T-13 | Observability: **AWS CloudWatch + Sentry** |
| T-14 | Secrets: **AWS Secrets Manager** |
| T-15 | Testing: **Vitest + Playwright** |
| T-16 | Verification checks are **structured rules checked in code**; the LLM extracts, analyses and writes feedback. |

### 2.3 Process and people

| ID | Answer |
|----|--------|
| P-01 | Workstream ownership **by portal** (SME, Institution, Fundora 4.0). Owner names not yet given. |
| P-02 | **No legal/compliance reviewer yet.** Needs to be found. |
| P-03 | **No real funding requirement sets yet.** |
| P-04 | The team will **create synthetic test documents**. |
| P-05 | Not applicable: the institution performs human review (Q-06). |
| P-06 | **No design inputs yet.** Design is part of this plan. |

---

## 3. Second-round decisions and what is still open

### 3.1 Decisions (4 Dec 2026)

| ID | Decision |
|----|----------|
| F-01 | "Additional Information Required" is answered by **updating the same submission** (no new slot). Submitting again to an institution already submitted to within 3 months is allowed **only after that institution has made a decision**. |
| F-02 | Slots belong to the **Fundora account**. Self-deleting an account **deletes its slot history**. |
| F-03 | Each target institution gets its **own verification run and Ready status**; lifecycle steps 6 to 13 are tracked per institution. |
| F-04 | These **block submission**: missing document, invalid or expired document, unreadable document, and failed eligibility. Other outcomes are submitted with a flag to the institution (Q-07). |
| Score | **Removed from the MVP** (5 Dec 2026) and deferred to the next version. The earlier scoring decisions (weighted checklist, pass mark 75, Fundora-set weights, visibility) are kept in R-01 for reference only and are not part of this plan. |
| F-05 | The SME can withdraw only **before review starts**. |
| F-06 | Institutions see the **ready flag and the requirement checklist result** (score removed, see Score row). Manual-verification flags were settled on 5 Dec (R-02, Section 3.2). |
| F-07 | AI recommendations use the **business profile, uploaded documents, approved opportunity eligibility rules, and remaining slots and past submissions**. |
| F-08 | **Super admin alone:** approves institutions, approves requirements, manages users, views applicant data. **Compliance/auditor:** audit logs, impact reports, verification/AI monitoring. **Analyst:** anonymised aggregated figures only. |
| F-09 | Rule types in the MVP: **document present, document age/expiry, period covered, numeric thresholds.** |
| F-10 | SMS/WhatsApp through a **local South African provider** (not yet named). SME notification events: verification result or corrections needed, submission status changes, slot restored, additional information requested. |
| F-11 | Institutions authenticate to the API with **API keys**. |
| F-12 | Self-service deletion removes **all Fundora-held data except audit logs**. Institutions keep copies they already received. The legal reviewer is still to confirm this. |
| F-13 | **Direct Anthropic API, extracted text only**; original files are never sent. |
| F-14 | Embeddings: **OpenAI embeddings.** |
| F-15 | **Claude classifies documents and extracts fields** from the OCR text; structured rules then check the values. An unreadable document must be **re-uploaded** by the SME. |
| F-16 | PostgreSQL (with pgvector) and Redis are **self-run on EC2/containers** on AWS. |
| F-17 | **One Auth0 tenant, roles stored in Auth0.** **MFA is not in the MVP.** |
| F-18 | **Lerato, Oreabetse and Nyiko** are the owners and designers (the split is not given yet, R-04). There is **no institution yet.** |

### 3.2 Decisions (5 Dec 2026)

| ID | Decision |
|----|----------|
| R-01 | **Superseded on 5 Dec 2026: scoring removed from the MVP.** Earlier answer, kept for the next version: both the blocking outcomes and a score of at least 75 had to pass; super admin edited weights with auditor review; score 0 to 100, recalculated on data change, per institution. None of this is built now. |
| R-02 | Items needing manual verification are shown to the institution **in the requirement checklist result** (as "needs manual verification" beside the requirement), with no separate flag list. |
| R-03 | Submitting again to the same institution after its decision **uses a new slot**. |
| R-05 | The first requirement sets and pilot users come from an **incubator partner**. The partner has not been named. |
| R-08 | **Auth0 Free plan.** |
| R-08b | **Auth0 Free is used for MVP development and the incubator pilot.** It allows up to 25,000 monthly active users and supports roles. Limits to design around: Organizations are capped at 5 on Free, so institutions are modelled with roles and user data instead; the Management API rate limit is low (2 requests per second sustained), so bulk invites and imports must be queued; there is no SLA; a custom domain needs a verified credit card; production and development environments are separate in paid plans. Revisit an upgrade before public launch. |
| R-06 | **Clickatell** is the SMS and WhatsApp provider (one API for both channels). **Opt-in consent:** SMS and WhatsApp are separate, unticked checkboxes at sign-up and in notification settings; Fundora stores the time and wording version of each consent; every message includes an opt-out; WhatsApp messages are only sent after opt-in and use pre-approved message templates. |
| R-07 | **Confirmed.** Webhook events: Application submitted, Status changed, Additional information provided, Application withdrawn. A test mode (sandbox) is included. Keys are rotated by creating a new key and then revoking the old one, with no automatic expiry. Keys are scoped to one institution. |
| R-11 | What gets embedded and sent to OpenAI is **left to the legal reviewer**. |

### 3.3 Still open

| ID | Question | Gates |
|----|----------|-------|
| R-04 | **Who owns what.** Which of Lerato, Oreabetse and Nyiko owns the SME portal, the institution portal and Fundora 4.0? Who owns platform/backend, AI/OCR, infrastructure and security? Who designs? The team will discuss this on 7 Dec. | Phases 0, 0b |
| R-05b | **Which incubator** will supply the first requirement sets and pilot users, and when can the plan expect the first set? To be decided in January. | Phase 2 |
| R-09 | **Self-run database and Redis.** You chose to describe this but no description came through. Who operates them, how are backups, high availability and patching handled, and which key management is used for S3 encryption? | Phase 1 |
| R-10 | **Legal review.** The team is working on finding a reviewer (P-02). For them to confirm: deletion that keeps audit logs (F-12), text sent to Anthropic (F-13), OpenAI embeddings and what is embedded (R-11), no MFA, and deletion of slot history. | Phases 5, 9 |

---

## 4. Phases

Phases overlap where dependencies allow; the "Depends on" line is the rule, not the order on the page.

### Phase 0: Foundations and inputs

**Goal:** Remove blockers and set up the base.

- Resolve the open items in Section 3.2 that gate Phases 0 to 2 (R-04, R-05b, R-09).
- Record decisions in a decision log (what, who, when, why).
- Repository, environments, GitHub Actions pipelines and Terraform base on AWS af-south-1 (T-01, T-12).
- Draft the data model, reviewing it against F-01, F-02, F-03, and the 13-step lifecycle (Q-03).
- Find and engage the legal/compliance reviewer (P-02).
- Obtain at least one real or public funding requirement set (P-03) so the rule model has real input (F-09).
- Create synthetic test documents, including poor-quality and invalid ones (P-04).

**Depends on:** nothing.
**Exit criteria:** infrastructure baseline exists; data model draft reviewed; legal reviewer engaged; at least one requirement set in hand.

---

### Phase 0b: Product design (parallel with Phases 1 and 2)

**Goal:** Design inputs for the three portals (P-06). Design is part of this plan.

- Brand and design tokens for shadcn/ui + Tailwind (T-11).
- User flows and wireframes for the SME portal, institution portal and Fundora 4.0, including the slot display and flagged-item views.
- Design review per portal with its owner (P-01).

**Depends on:** Phase 0 (R-04 for who designs).
**Gates:** the UI work in Phases 3, 7 and 8.
**Exit criteria:** approved flows and screens for the MVP screens of each portal.

---

### Phase 1: Platform core

**Goal:** Shared backend, database and security base (PRD §3, §6, §7).

- Express backend skeleton, REST conventions, Prisma schema and migrations on PostgreSQL (with pgvector available).
- Auth0 integration: registration, sign-in/out, email verification, password reset, account management (PRD §3.1.1); one tenant with roles stored in Auth0; MFA not in the MVP (F-17); Auth0 Free plan (R-08b).
- Role-based access control with institutional data separation: institution administrator, funding officer, application reviewer, read-only analyst (PRD §3.2.3); Fundora roles super admin, compliance/auditor, analyst (D-04, F-08).
- Slots owned by the Fundora account; deleting an account deletes its slot history (F-02).
- Audit logging for sensitive actions (PRD §3.3.3, §6).
- S3 document storage with encryption in transit and at rest (T-07, F-16).
- BullMQ/Redis job infrastructure (T-08), with PostgreSQL (pgvector) and Redis self-run on AWS EC2/containers, including backups, patching and recovery (F-16, R-09).
- AWS SES email (T-09).
- Observability with CloudWatch and Sentry; secrets in Secrets Manager (T-13, T-14).
- Backups.
- Frontend foundation: one React app with role-based areas, routing, API client, shadcn/ui + Tailwind (T-10, T-11).
- Testing foundation: Vitest and Playwright (T-15).

**Depends on:** Phase 0.
**Exit criteria:** a user can register, verify and sign in; roles are enforced by tests; an audit event is written; a file can be stored and fetched securely; jobs run.

---

### Phase 2: Institutions, opportunities and the requirement model

**Goal:** Funding requirements exist as structured, approved data (PRD §3.2, §4.3).

- Institution profile model and admin-side onboarding and approval (data and API; full admin UI in Phase 8).
- Opportunity model: amounts, eligibility, required documents, financial requirements, deadlines, additional conditions (PRD §3.2.4); each opportunity has its own verification requirements.
- **Structured rule model** (T-16): rule types document present, document age/expiry, period covered and numeric thresholds (F-09), stored and evaluated in code, including free-form custom document categories (Q-12).
- Requirement authoring by institutions in their portal and by Fundora admins, with Fundora approval before go-live (Q-05).
- Retrieval over approved requirement data in pgvector using OpenAI embeddings, so the LLM only explains from approved information (T-04, F-14). What is embedded awaits the legal reviewer (R-11).
- Institution portal: login, profile, create/edit/publish/unpublish opportunities.
- Applications can only target onboarded institutions (Q-02).

**Depends on:** Phase 1.
**Gated by:** P-03: the incubator partner's first requirement set (R-05, R-05b).
**Exit criteria:** one real requirement set (P-03) can be entered, approved, published and evaluated by rules in code.

---

### Phase 3: SME portal core

**Goal:** An SME can build a profile, upload documents and start an application (PRD §3.1).

- Business profile with all PRD §3.1.2 fields, supporting registered and unregistered businesses (Q-04).
- Document upload, view, replace, manage; formats per Q-08; association with the business profile.
- Opportunity listings for onboarded institutions: requirements, eligibility, required documents.
- Application creation with one or more target institutions (up to 4, D-01/D-06); draft saving and resuming.
- Application dashboard with the PRD §3.1.8 counts, mapped to the 13-step lifecycle.
- Self-service account deletion: removes all Fundora-held data except audit logs (F-12), including slot history (F-02).
- English-only responsive UI (Q-11).

**Depends on:** Phases 0b, 1, 2.
**Gated by:** nothing outstanding, apart from the legal reviewer confirming F-12 (R-10).
**Exit criteria:** an SME can register a business (registered or not), upload documents, pick institutions, and save a draft.

---

### Phase 4: Document processing and verification

**Goal:** The readiness check, one of Fundora's primary differentiators (PRD §3.1.5, §4.1).

- Open-source OCR pipeline (T-02) for text PDFs, scanned PDFs, photos, Word and Excel files (Q-08), with readability checks.
- Document classification and field extraction by Claude from the OCR text, with every extracted value traceable to its source document (PRD §4.1). Unreadable documents must be re-uploaded (F-15).
- Verification against each target institution's requirements, covering all nine PRD §3.1.5 categories, using structured rules in code (T-16, F-03).
- Results classified into the six PRD types: missing, invalid, unreadable, inconsistent, failed eligibility, requires manual verification.
- Blocking outcomes: missing, invalid or expired, unreadable, and failed eligibility; all other outcomes are submitted with a flag to the institution (F-04, Q-07).
- Verification run records (inputs, results, requirement versions) for reproducibility and audit.
- Revalidation of corrected applications (PRD §5).

**Depends on:** Phases 2, 3.
**Gated by:** nothing outstanding.
**Exit criteria:** applications built from the synthetic samples (P-04) produce results in each applicable result type, each tied to a requirement and a source document.

---

### Phase 5: AI assessment, feedback and recommendations

**Goal:** Requirement-based explanations and recommendations (PRD §3.1.7, §4.2).

- Claude integration (T-03) through the direct Anthropic API, sending extracted text only (F-13), for extraction, business and business-plan analysis, inconsistency identification and feedback generation.
- Feedback for each verification result: what is wrong, which requirement it comes from, and the recommended corrective action. Every message cites its requirement; nothing is invented (PRD §3.1.7, §4.2).
- Outputs constrained to retrieved, approved requirement data (T-04).
- AI funding opportunity recommendations (D-02), based on the business profile, uploaded documents, approved eligibility rules, and remaining slots and past submissions (F-07).
- AI evaluation harness against the synthetic samples (P-04) and monitoring of AI processing quality (T-13, T-15).
- Uncertain outputs are flagged for institution review rather than guessed (Q-06).
- Institutions do not see AI-written text; they see the ready flag and checklist result (D-03, F-06).

**Depends on:** Phase 4.
**Gated by:** R-10 (legal view on F-13 and on what is embedded, R-11).
**Exit criteria:** every message shown to an SME cites its requirement; tests show no uncited feedback; recommendations follow the agreed rules.

---

### Phase 6: Submission control, slots and lifecycle

**Goal:** Submission only when ready, within the slot limit, and every status change recorded (PRD §3.1.6, §5).

- Application state machine for the 13-step lifecycle (Q-03), with per-institution submissions (F-03), recording every transition with timestamp and actor.
- Submit control disabled while not ready (any blocking outcome), showing outstanding requirements, explanations and corrective actions; enabled when ready; submission recorded.
- **Slot engine** (D-01/D-06): 4 slots per business, a slot used on submission, restored 3 months after that submission, no early restore; scheduled processing for restoration. Additional information updates the same submission with no new slot; submitting again to the same institution is allowed only after its decision (F-01). A new submission after a decision uses a new slot (R-03).
- Delivery to onboarded institutions through the portal and through the API (Q-01, Q-02).
- Withdrawal: the SME can withdraw only before review starts (F-05).
- Notifications by email, in-app and SMS/WhatsApp (Clickatell, with per-channel opt-in, R-06), and webhooks to institutions (Q-09, F-10). SME events: verification result or corrections needed, status changes, slot restored, additional information requested.
- Disbursed status set by institutions only (D-05).
- SME dashboard history and institutional feedback (PRD §3.1.8).

**Depends on:** Phases 4, 5. Delivery overlaps Phase 7.
**Gated by:** nothing outstanding.
**Exit criteria:** submit control demonstrably follows readiness; slot counts and restore dates are correct in tests; all transitions are logged.

---

### Phase 7: Funding institution portal and API integration

**Goal:** Institutions receive, review and decide on applications (PRD §3.2.5 to §3.2.7).

- View submitted applications, applicant information and authorised documents.
- The ready flag and requirement checklist result; no AI-written text (D-03, F-06). Manual-verification items appear in the checklist result as "needs manual verification" (R-02).
- Review of flagged and uncertain items by the institution (Q-06, Q-07).
- Request additional information, update statuses, record funding decisions, give feedback; Disbursed status.
- Basic analytics (PRD §3.2.6); disbursed amounts are institution-reported (Q-13).
- Role-based visibility per institution role.
- **API integration (Option B):** secure REST, application submission endpoints, document transfer, status synchronisation, webhooks, authentication and authorisation, integration monitoring, error handling and retries (PRD §3.2.7). Institutions authenticate with API keys (F-11); webhook events, sandbox and key rotation are R-07.

**Depends on:** Phases 2, 6.
**Gated by:** nothing outstanding.
**Exit criteria:** an institution user sees only its own applications and can change a status that the SME then sees; an API-integrated test institution can receive an application and sync statuses.

---

### Phase 8: Fundora 4.0 administration

**Goal:** The internal team can manage and monitor the platform (PRD §3.3).

- Admin authentication and the three roles (D-04, F-08): the super admin alone approves institutions, approves requirements, manages users and views applicant data; the compliance/auditor reads audit logs, impact reports and verification/AI monitoring; the analyst sees anonymised aggregated figures only.
- Dashboard with all PRD §3.3.1 counts.
- User management: view, search, suspend, reactivate, restrict, activity review; sensitive actions audited (PRD §3.3.3).
- Institution management: register, approve, edit, suspend, reactivate, manage representatives and API access, monitor activity.
- Requirement approval workflow (Q-05).
- Application oversight: volumes, filters, verification failures, common deficiencies, correction and resubmission rates, processing failures; confidential data permission-controlled.
- Impact measurement and reporting (PRD §3.3.2, §3.3.7), with disbursed funding institution-reported (Q-13).
- Platform management: AI processing monitoring, verification monitoring, activity logs, permissions.

**Depends on:** Phases 1, 2, 4, 6, 7.
**Gated by:** nothing outstanding.
**Exit criteria:** dashboard figures reconcile with the database; every sensitive admin action appears in the audit log; each role sees only what F-08 defines.

---

### Phase 9: Hardening, compliance and release readiness

**Goal:** Safe, tested, ready for formal review (PRD §6).

- Security review: authentication, RBAC, institution data separation, API authentication, document access, encryption, sessions.
- Data protection: consent management, deletion flow, incident monitoring; retention is keep-until-deletion (Q-10) unless the legal review changes it (F-12).
- Formal legal and compliance review for POPIA (P-02), including text sent to Anthropic (F-13), OpenAI embeddings (F-14), deletion that keeps audit logs (F-12), slot-history deletion (F-02) and the absence of MFA (F-17); see R-10.
- Testing: unit, integration, end-to-end (Vitest, Playwright), permission tests, AI evaluation results.
- Performance checks on OCR, verification and dashboards.
- Backup and recovery test; monitoring and alerting.
- User acceptance testing with the first institutional partner(s) and sample SMEs.
- Deployment runbook and go-live checklist.

**Depends on:** Phases 1 to 8 (security and testing run alongside earlier phases; this is the formal gate).
**Exit criteria:** compliance review done and findings addressed; acceptance criteria below met.

---

## 5. Dependency overview

```
Phase 0 (foundations, inputs) ──┬── Phase 0b (design) ───────────────┐
                                └── Phase 1 (platform core)          │
                                       ├── Phase 2 (institutions, requirement model)
                                       │      └── Phase 3 (SME core) ◄─ Phase 0b
                                       │             └── Phase 4 (OCR + verification)
                                       │                    └── Phase 5 (AI feedback + recommendations)
                                       │                           └── Phase 6 (submission, slots, lifecycle)
                                       │                                  └── Phase 7 (institution portal + API)
                                       └── Phase 8 (admin) ── reads from Phases 2, 4, 6, 7
                                                                   └── Phase 9 (hardening, compliance, release)
```

---

## 6. Which open items gate which phase

| Phase | Resolve before it starts | Can resolve during (that item's work waits) |
|-------|--------------------------|----------------------------------------------|
| 0 | R-04 | |
| 0b | R-04 (who designs) | |
| 1 | R-09 | |
| 2 | R-05b (first requirement set) | |
| 3 | | R-10 (deletion wording) |
| 4 | | |
| 5 | R-10 | |
| 6 | | |
| 7 | | |
| 8 | | |
| 9 | R-10 (legal reviewer engaged) | |

---

## 7. Acceptance criteria (MVP)

1. An SME (registered or not) can register, create a profile, upload documents in the supported formats, pick up to 4 institutions and create an application.
2. Verification runs per institution, covers the nine PRD §3.1.5 categories, and returns the six result types.
3. Every verification result and AI message cites its funding requirement and, where relevant, its source document.
4. The submit control is disabled until the application is ready (no missing, invalid, unreadable or failed-eligibility outcome); items needing manual verification show in the institution's checklist result (Q-07, R-02).
5. A business has 4 slots; each submission uses one; each restores 3 months after its submission; none restores early.
6. AI recommendations work as defined in F-07.
7. Institutions see the ready flag and requirement checklist result, can manage opportunities and applications for their own institution, review flagged items, and update statuses; an API-integrated institution can receive applications and synchronise statuses.
8. The 13-step lifecycle is recorded with timestamps and actors; Disbursed is set by institutions and shown to SMEs.
9. Fundora 4.0 provides the dashboard, user and institution management, requirement approval, impact reporting and audit logs, with roles as defined in F-08.
10. Notifications are delivered by email, in-app and SMS/WhatsApp, and webhooks reach API institutions.
11. Documents are encrypted in transit and at rest; access is role-controlled; institution data is separated.
12. The POPIA legal and compliance review is complete.

---

## 8. Risks

| Risk | Where | What to watch |
|------|-------|---------------|
| No institution named and no real requirement data yet; the rules depend on it | Phases 2, 4 | R-05b: name the incubator and get the first set early |
| Slots belong to the account and deletion wipes slot history, so an SME can restore all 4 slots by deleting the account and registering again. This follows from the F-02 decisions. | Phases 1, 3, 6 | Recorded so it is visible; revisit if it matters |
| Open-source OCR on low-quality phone photos and scans; unreadable documents block submission | Phase 4 | Test with poor-quality synthetic samples early |
| Text leaves the af-south-1 region for two AI vendors (Anthropic for Claude, OpenAI for embeddings); what is embedded is undecided | Phases 5, 9 | Legal reviewer needed early (R-10) |
| No legal reviewer yet | Phase 9 | Engage in Phase 0 |
| Self-run PostgreSQL and Redis put backups, patching and recovery on the team; MFA is not required; no description of operations yet | Phases 1, 9 | R-09; security review in Phase 9 |
| Auth0 Free has a low Management API rate limit, no SLA and a 5-Organization cap | Phase 1 | Queue bulk user operations; revisit an upgrade before public launch (R-08b) |
| Owners not assigned for any portal or stream | All | R-04 |
| Wider scope (API, recommendations, SMS/WhatsApp) | Phases 5, 6, 7 | Opt-in consent and WhatsApp templates need setup with Clickatell early (R-06) |
| Free-form document categories with a limited set of rule types | Phase 2 | Check the four rule types against real requirement data |

---

## 9. Immediate next steps

1. Decide the open items in Section 3.3, starting with those that gate Phases 0 to 2: R-04 (team discussion on 7 Dec), R-09, and R-05b (January).
2. Start the people and data tasks now: legal reviewer (P-02), the incubator partner and its first requirement set (P-03), synthetic test documents (P-04).
3. Start design (Phase 0b) once R-04 says who designs.
4. Answer the remaining items before the phase they gate.
