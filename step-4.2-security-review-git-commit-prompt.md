# Step 4.2 — Security Review & Git Commit

## Objective

Finalize the shared team onboarding baseline prepared in Step 4.1, verify repository security and sharing boundaries, and prepare an approved Git commit for colleague onboarding.

## 1. Review the prepared changes

Review the Step 4.1 changes against the repository readiness audit.

Confirm that:

- CLI remains the primary testing approach.
- Interactive SSO is the demonstrated authentication procedure.
- Authentication state must not be saved or exported.
- Test selection requires an explicit, nonzero expected test count.
- Healer instructions prohibit weakening assertions, changing expected results or hiding failures.
- Historical PoC results are clearly distinguished from fresh-clone verification.
- The three-sprint MVP and fourth-sprint contingency plan remain unchanged.

## 2. Verify the Git commit allowlist

Only the following files are candidates for this commit:

- `.env.example`
- `.github/agents/cli-test-healer.agent.md`
- `.github/agents/playwright-test-healer.agent.md`
- `README.md`
- `CLI-POC-WALKTHROUGH.md`
- `POC-WALKTHROUGH.md`
- `TEAM-ONBOARDING.md`

Inspect the complete changes for these files.

Verify that no credentials, corporate URLs, authentication material, internal application details or sensitive execution evidence are included.

Run read-only Git checks to confirm:

- Working tree status.
- Changed and untracked files.
- Diff integrity.
- Current staged files.
- Git exclusion and tracking status of internal artifacts.

Do not rely solely on the PowerShell wrapper exit code. Inspect the actual command output.

## 3. Review the internal handoff package

Inspect the prepared package under `local/candidate-internal/`.

Confirm that it contains:

- Package index.
- Reference test plan.
- Passing E2E test script.
- Controlled Healer exercise instructions.
- Sanitized PoC Review HTML.
- Sanitized Framework Proposal HTML.

Verify that relative links resolve and that historical results are accurately represented.

Keep this package excluded from Git. Identify any remaining sharing restrictions and required approvals.

Do not distribute the package.

## 4. Approval Gate A — Pre-commit review

Report:

- Files proposed for commitment.
- Security review results.
- Git exclusion verification.
- Internal package readiness.
- Outstanding risks and blockers.
- Recommended GO or NO-GO decision.

Stop and wait for explicit approval before staging or committing.

## 5. Approval Gate B — Commit and push

After explicit approval:

- Stage only the approved allowlisted files.
- Inspect the complete staged diff.
- Confirm that no additional files are staged.
- Create the commit using:

`docs: prepare CLI testing agents team onboarding baseline`

Push to the configured corporate repository only after explicit push approval.

Verify and report the commit hash, branch, push result and final working tree status.

## Restrictions

- Do not use `git add .` or force-add ignored files.
- Do not commit internal handoff artifacts or raw execution evidence.
- Do not modify dependencies, test implementations or application configurations.
- Do not modify corporate security settings.
- Do not install packages or browsers.
- Do not execute application tests.
- Do not expand the implementation scope.
- Do not declare fresh-clone reproducibility or final team baseline freeze.

Step 4.3 remains responsible for colleague fresh-clone verification and final baseline acceptance.

Proceed with the review only and stop at Approval Gate A.
