# Agent Hub 2027 — Epic and Story Backlog

Planning draft | 3 delivery sprints + 1 contingency sprint | 13 stories

Source: [Agent Hub 2027 Testing Framework Proposal](agenthub-2027-testing-framework-proposal.html), sections 04–07. Story IDs, titles, sprint allocation and dependencies are retained; detailed acceptance criteria and capability-based Epic grouping are proposed refinements, not existing Jira records.

## Epic definitions

### EP01 — Testing Foundation & PoC Stabilization

**Objective:** Establish a reproducible, evidence-backed CLI testing baseline and reliable execution safeguards.

**Stories:** S1-01, S1-05.

### EP02 — AI-Assisted API Testing

**Objective:** Demonstrate contract-driven API planning, generation and execution.

**Stories:** S1-02, S1-03, S1-04.

### EP03 — AI-Assisted E2E Testing

**Objective:** Demonstrate repeatable complex workflows and controlled repair.

**Stories:** S2-01, S2-02, S2-03.

### EP04 — Unified Testing Framework & Operational Readiness

**Objective:** Integrate E2E, API, regression and health check capabilities into an accepted MVP.

**Stories:** S2-04, S3-01, S3-02, S3-03, S3-04.

## Story mapping

| Story | Sprint | Epic | Title |
|---|---|---|---|
| S1-01 | 1 | EP01 | Review CLI PoC and freeze baseline |
| S1-02 | 1 | EP02 | Confirm API contracts, access and test data |
| S1-03 | 1 | EP02 | Extend Planner for API cases |
| S1-04 | 1 | EP02 | Extend Generator and execute API pilot |
| S1-05 | 1 | EP01 | Resolve or document tooling reliability |
| S2-01 | 2 | EP03 | Design complex E2E scenario |
| S2-02 | 2 | EP03 | Generate and execute complex E2E |
| S2-03 | 2 | EP03 | Validate repair and defect boundaries |
| S2-04 | 2 | EP04 | Unify framework conventions |
| S3-01 | 3 | EP04 | Implement regression suite |
| S3-02 | 3 | EP04 | Implement health check suite |
| S3-03 | 3 | EP04 | Consolidate reporting and defect handoff |
| S3-04 | 3 | EP04 | Framework acceptance and handover |

## Sprint 1 — Baseline + API feasibility

### S1-01 — Review CLI PoC and freeze baseline

**Issue type:** Story  
**Epic:** EP01 — Testing Foundation & PoC Stabilization  
**Dependency:** Phase 3B; access and sharing approvals

**Objective**

Establish an approved, reproducible team baseline from the supervised CLI PoC.

**Scope**

Reconcile HTML review and evidence inventory; complete onboarding and approved fresh-clone replay; record baseline commit and limitations.

**Acceptance criteria**

- [ ] Review and evidence inventory are approved.
- [ ] Colleague fresh-clone setup and authorized scenario replay succeed with actual results.
- [ ] Baseline commit and outstanding limitations are recorded.
- [ ] No sensitive artifacts are committed.

### S1-02 — Confirm API contracts, access and test data

**Issue type:** Story  
**Epic:** EP02 — AI-Assisted API Testing  
**Dependency:** Service owner

**Objective**

Establish a verified and authorized API pilot scope.

**Scope**

Identify 2–3 endpoints using OpenAPI/Swagger or approved alternative documentation; confirm expected behavior, runtime authentication, isolated data and cleanup.

**Acceptance criteria**

- [ ] Endpoint inventory and contract sources are documented.
- [ ] Service owner approves pilot and expected behavior.
- [ ] Authorized access and test data are verified or explicitly blocked.
- [ ] No browser token extraction.

### S1-03 — Extend Planner for API cases

**Issue type:** Story  
**Epic:** EP02 — AI-Assisted API Testing  
**Dependency:** S1-02

**Objective**

Enable contract-grounded API test planning.

**Scope**

Extend Planner instructions; map features to scenarios and test IDs; define positive and negative cases, inputs and expected outcomes.

**Acceptance criteria**

- [ ] At least six reviewed cases across the pilot endpoints cover success, invalid input, authorization and schema/business rules where applicable.
- [ ] Each case references an approved contract.
- [ ] Undocumented expectations are flagged.

### S1-04 — Extend Generator and execute API pilot

**Issue type:** Story  
**Epic:** EP02 — AI-Assisted API Testing  
**Dependency:** S1-03

**Objective**

Generate and verify executable API tests.

**Scope**

Extend Generator for Playwright TypeScript request fixtures; implement reviewed assertions, runtime auth, cleanup and reporting.

**Acceptance criteria**

- [ ] Approved cases execute in non-production.
- [ ] Expected positive and negative outcomes are verified.
- [ ] HTML/JUnit evidence and repeatable command are available.
- [ ] No secrets are stored in Git.
- [ ] Blocked or skipped cases are not passes.

### S1-05 — Resolve or document tooling reliability

**Issue type:** Story  
**Epic:** EP01 — Testing Foundation & PoC Stabilization  
**Dependency:** S1-01 (coordinate during baseline verification)

**Objective**

Make execution outcomes trustworthy despite known tooling issues.

**Scope**

Investigate PowerShell wrapper and relevant console errors; verify browser setup; introduce explicit test selection and expected-count guard.

**Acceptance criteria**

- [ ] Zero selected tests cannot be reported as success.
- [ ] Wrapper errors are distinguished from actual runner outcomes.
- [ ] Relevant console/browser issues are resolved or documented with impact, workaround and owner.
- [ ] Unresolved blockers remain visible.

## Sprint 2 — Complex E2E + integration foundation

### S2-01 — Design complex E2E scenario

**Issue type:** Story  
**Epic:** EP03 — AI-Assisted E2E Testing  
**Dependency:** Approved baseline; owner approval

**Objective**

Define an approved representative multi-step workflow.

**Scope**

Select one workflow with at least two meaningful state transitions, dependent actions, intermediate/final assertions, isolated data and cleanup.

**Acceptance criteria**

- [ ] Service owner approves workflow and permitted actions.
- [ ] Reviewed plan defines preconditions, transitions, assertions and cleanup.
- [ ] Stable test data and authentication approach are confirmed.

### S2-02 — Generate and execute complex E2E

**Issue type:** Story  
**Epic:** EP03 — AI-Assisted E2E Testing  
**Dependency:** S2-01

**Objective**

Demonstrate repeatable execution of the approved complex workflow.

**Scope**

Generate TypeScript test using CLI agents; implement stable locators, dynamic waits, reusable fixtures and cleanup.

**Acceptance criteria**

- [ ] Two runs from clean starting states pass with intermediate and final assertions intact.
- [ ] Actual HTML/JUnit evidence is retained.
- [ ] Cleanup is verified and reusable fixtures documented.

### S2-03 — Validate repair and defect boundaries

**Issue type:** Story  
**Epic:** EP03 — AI-Assisted E2E Testing  
**Dependency:** S2-02

**Objective**

Demonstrate bounded locator repair without hiding business failures.

**Scope**

Inject one realistic locator fault in a local copy; use fresh UI evidence for repair; separately exercise a safe controlled business assertion failure.

**Acceptance criteria**

- [ ] Original baseline and failure evidence remain intact.
- [ ] Locator-only repair passes on rerun without weakening assertions.
- [ ] Business assertion failure remains visible and is not healed into a pass.
- [ ] Repair attempts and classification are recorded.

### S2-04 — Unify framework conventions

**Issue type:** Story  
**Epic:** EP04 — Unified Testing Framework & Operational Readiness  
**Dependency:** S1-04; S2-02

**Objective**

Establish shared foundations for all four testing capabilities.

**Scope**

Align configuration, authentication, fixtures, feature/scenario/test IDs, suite tags and result schema across API and E2E.

**Acceptance criteria**

- [ ] Shared conventions are documented and used by representative API and E2E tests.
- [ ] Explicit selection and environment configuration work.
- [ ] Interactive SSO remains supported.
- [ ] Sensitive local artifacts remain excluded.

## Sprint 3 — Four-suite MVP + handover

### S3-01 — Implement regression suite

**Issue type:** Story  
**Epic:** EP04 — Unified Testing Framework & Operational Readiness  
**Dependency:** S2-04

**Objective**

Enable repeatable risk-based regression execution.

**Scope**

Select existing API and E2E cases using tags; document risk rationale and execution command without duplicating scripts.

**Acceptance criteria**

- [ ] Approved regression selection includes representative API and E2E cases.
- [ ] Expected test count is verified.
- [ ] Actual execution and results are available through a repeatable command.

### S3-02 — Implement health check suite

**Issue type:** Story  
**Epic:** EP04 — Unified Testing Framework & Operational Readiness  
**Dependency:** S2-04

**Objective**

Provide fast, non-destructive environment readiness checks.

**Scope**

Select approved critical-path checks; define readiness criteria and execution command; report environment status and blockers.

**Acceptance criteria**

- [ ] Approved checks execute without destructive actions.
- [ ] Readiness criteria and expected count are documented.
- [ ] Actual results distinguish ready, failed and blocked conditions.
- [ ] Runtime is measured against an agreed target.

### S3-03 — Consolidate reporting and defect handoff

**Issue type:** Story  
**Epic:** EP04 — Unified Testing Framework & Operational Readiness  
**Dependency:** S3-01; S3-02

**Objective**

Provide consistent actionable results across testing capabilities.

**Scope**

Consolidate HTML/JUnit results with suite, environment and run IDs, counts, evidence links and failure classification; prepare defect-ready summaries.

**Acceptance criteria**

- [ ] Reports reconcile with actual runner results.
- [ ] Pass/fail/blocked/skipped counts are distinct.
- [ ] Zero tests never count as pass.
- [ ] Evidence links resolve in approved storage.
- [ ] Defect summaries include reproducible context without secrets.

### S3-04 — Framework acceptance and handover

**Issue type:** Story  
**Epic:** EP04 — Unified Testing Framework & Operational Readiness  
**Dependency:** S3-03

**Objective**

Obtain MVP acceptance and transfer operational ownership.

**Scope**

Demonstrate all four capabilities; verify coverage, repeatability, security and reporting gates; deliver runbook, limitations, ownership and follow-up backlog.

**Acceptance criteria**

- [ ] At least one simple and one complex E2E scenario, 2–3 API endpoints and six cases, regression and health check selections are demonstrated.
- [ ] Two consecutive clean runs of representative suites are evidenced.
- [ ] Runbook and ownership are approved.
- [ ] QA lead records acceptance or explicit outstanding gates.

## Sprint 4 — Contingency only

Resolve carryover blockers, stabilize failed acceptance gates and rerun verification. No mandatory new scope or additional planned story.

## Common delivery boundaries

- Approved non-production environments only; interactive SSO/MFA where required; no exported authentication state or secrets in Git.
- AI-assisted planning, generation and bounded repair; actual execution evidence is the source of truth. Never weaken assertions or hide failures.
- Exhaustive coverage, unattended authentication, autonomous defect filing, broad semantic evaluation and unrestricted self-healing are outside MVP scope. CI is conditional on approval and feasibility.
- Owners, estimates, actual Jira Epic keys, sprint dates and capacity remain to be confirmed. Epic IDs and Story IDs are planning references only. Blocked acceptance criteria remain open, not passed.
- Current onboarding commit is not proof of colleague reproducibility; Step 4.3 verification remains part of S1-01.
