# Step 4.1 — Team Onboarding Package Preparation

Use the standard Copilot Agent in the existing local Playwright PoC workspace. Read the latest repository readiness audit, existing walkthroughs, local reference plan, passing test, controlled failure evidence, review and proposal before editing. If any are unavailable, report the gap rather than inventing details.

## Objective
Prepare a minimal, colleague-ready onboarding package based on the demonstrated CLI Planner, Generator and Healer workflow. Preserve the existing successful PoC and prepare a candidate change set for human review. Do not claim fresh-clone reproducibility yet.

## Tasks
1. Reconcile README and CLI walkthrough with actual demonstrated behavior. Document prerequisites, locked dependency versions, npm ci, local CLI launchers, approved browser preflight, public smoke test, custom-agent selection and local environment setup. Document interactive headed SSO/MFA and Inspector resume; never export authentication state. Explain explicit test selection and expected nonzero test count.
2. Create TEAM-ONBOARDING.md with ordered setup, verification commands, expected outcomes, troubleshooting and a concise completion checklist. Distinguish navigation-only seed checks from authenticated acceptance tests.
3. Prepare a reviewed reference package locally: existing reference plan, passing E2E script and instructions for reproducing one controlled pre-submission locator failure and bounded repair on a separate copy. Preserve original source, assertions and historical evidence. Do not create a redundant public three-role demonstration.
4. Prepare sanitized copies of the existing PoC review and framework proposal HTML for potential approved internal sharing. Preserve their cross-reference, distinguish historical evidence from new verification, remove or replace inaccessible local evidence links with accurate evidence summaries. Do not invent evidence or change the approved delivery scope.
5. Align conflicting legacy healer instructions with CLI safeguards: no weakened assertions, changed expected behavior, hidden failures or skipped-test success. Keep native MCP secondary where unavailable.
6. Document unresolved browser setup, terminal wrapper and console issues, and the fresh-start verification gate. Do not change security settings, upgrade dependencies, activate CI or expand scope.
7. Keep sensitive and internal artifacts ignored until explicit destination and data-owner approval. Prepare candidate internal artifacts under an ignored local staging area; do not relax ignore rules for them yet. Never share credentials, environment values, cookies, tokens, browser profiles, raw logs, snapshots, traces or sensitive execution evidence. Generic documentation must contain no internal identifiers or URLs.

## Validation and report
Perform static checks of documentation, relative links, candidate paths, ignore/tracking status and consistency with the actual configuration. If Git checks cannot run, provide exact read-only commands for the user. Do not execute application tests or install packages in this step. Report:
- Files created or modified and their purpose.
- Candidate generic commit paths versus internal candidates requiring approval versus permanently local evidence.
- Validation results, unresolved blockers and any assumptions.
- Exact colleague onboarding steps and expected results.
- Proposed next-step commit allowlist, without staging anything.

Stop after preparation and report. Do not commit, push, tag, force-add ignored files, or upload local artifacts. Step 4.2 is human security review and approved commit; Step 4.3 is colleague fresh-clone verification and baseline freeze. Preserve the existing delivery plan and contingency allocation.
