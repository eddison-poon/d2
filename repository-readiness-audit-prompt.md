# Repository Readiness Audit — Copilot Prompt

## Objective
Perform a read-only audit of the current local Playwright CLI testing-agent PoC repository to determine whether a colleague can clone it, prepare their environment and reproduce the demonstrated PoC before Sprint 1. This is part of Phase 4 (PoC Review and Baseline Freeze).

## Audit scope
1. Inspect the current branch, commit, upstream status, tracked files, untracked files and relevant ignored paths. Use read-only Git commands (git status, git ls-files, git check-ignore, git log, git diff). If Git tools are unavailable, request the minimum manual checks and mark the audit incomplete.
2. Inspect package manifests, lockfile, Playwright configuration, agent definitions, seed/public smoke tests, environment template, README and walkthroughs. Verify whether the CLI Planner, Generator and Healer and any legacy MCP definitions are present and clearly distinguished.
3. Locate the local reference test plan, passing E2E script, controlled locator-failure/healer exercise, interactive SSO implementation, PoC review HTML, proposal HTML and supporting evidence. Identify dependencies and broken relative links. Distinguish files actually present from files merely mentioned.
4. Assess whether a fresh clone can reproduce setup, public smoke testing, approved non-production E2E testing and the controlled healer exercise. Check documented prerequisites, supported browser, Node/npm, npm ci, CLI invocation, local environment configuration, interactive SSO, expected results and known limitations. Do not execute tests or install anything.
5. Assess known blockers: organization-managed MCP access, browser availability, PowerShell wrapper errors, console errors, test selection and repeatability. Distinguish observed evidence from assumptions.
6. Classify each missing or local-only artifact: safe generic shared baseline candidate; internal-only candidate requiring approval/sanitization; or must remain local. Do not assume a company repository is approved for all internal material. Never disclose credentials, tokens, cookies, authentication state, sensitive URLs or raw sensitive evidence.

## Deliverable
Return a concise professional Markdown audit in chat:
- Current baseline (branch, commit, scope and evidence limitations).
- Inventory table: artifact/path, tracked/ignored/missing status, required for onboarding, sharing classification, recommended action.
- Fresh-clone readiness assessment and concrete gaps, with severity and evidence.
- Minimal proposed file changes and exact candidate paths for a future approved commit; distinguish additions, updates and files to keep excluded.
- Colleague onboarding checklist with prerequisites, setup, verification and expected outcomes.
- Go/no-go recommendation for team baseline freeze, outstanding approvals and blockers.

Preserve the existing three-sprint MVP plus fourth contingency sprint plan. Do not expand implementation scope. Do not claim repeatability without evidence.

## Restrictions
Read-only audit only. Do not modify or create repository files, change ignore rules, stage, commit, push, tag, install dependencies, execute tests, launch browsers, change security settings or save/export authentication state. Do not upload internal artifacts to external services. Report sensitive findings by category or redacted path only. Stop after presenting the audit and await approval before remediation.
