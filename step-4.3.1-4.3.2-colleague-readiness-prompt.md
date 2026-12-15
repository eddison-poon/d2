# Step 4.3.1 & 4.3.2 — Colleague Environment Readiness Verification

## Objective
Verify that a colleague can prepare a fresh clone of the approved shared repository and execute the public browser/runner checks independently. This is environment readiness only, not corporate scenario replay or team baseline freeze.

## Instructions
Use ordinary Copilot Agent mode in VS Code. Read TEAM-ONBOARDING.md, README.md, CLI-POC-WALKTHROUGH.md, package.json and the lockfile before execution. Follow the repository's approved instructions and inspect actual command results. Do not ask the user to execute commands manually unless approval, interactive action or a tool limitation requires it.

### Step 4.3.1 — Environment setup
1. Confirm the workstation, repository access, approved network/package registry access and Copilot terminal/file permissions. Use a fresh clone of the approved company repository in a new directory; if not already cloned, ask for the approved repository location locally. Never expose its URL in the report.
2. Record branch, commit, working tree status and whether the commit matches the team-approved baseline. Do not overwrite existing work.
3. Check Node.js and npm versions against the repository requirements. Run npm.cmd ci on Windows (npm ci on other supported platforms) using approved package sources. Do not upgrade dependencies or change proxy, certificate or security settings.
4. Verify the workspace-local Playwright Test and Playwright CLI versions against the lockfile using their local launchers. Expected baseline: Test 1.66.0 and CLI 0.1.26; report any mismatch rather than changing versions.
5. Confirm that CLI Test Planner, CLI Test Generator and CLI Test Healer are visible/selectable in VS Code. Ask the user to confirm UI visibility if it cannot be inspected directly. Do not invoke corporate workflows.
6. Identify an approved installed browser and verify the documented browser configuration. Obtain explicit approval before installing any missing browser or system software through approved channels.

### Step 4.3.2 — Public smoke verification
1. Using the workspace-local Playwright CLI launcher and the documented browser options, open the public TodoMVC demo in a fresh named headed session. Capture a readable snapshot confirming the expected page and close only that named session. Record actual browser/channel, command and result. Do not access the corporate application.
2. Inspect the public smoke script and runner configuration. Verify test discovery selects exactly one intended public smoke test before running the documented npm.cmd run test:smoke command (or platform equivalent). Ensure no corporate scenario or seed is selected.
3. Execute the public smoke test. Require exactly one executed pass, zero failures and zero skips, supported by actual runner output and available local report evidence. Zero tests, skipped tests and empty reports are not passes.
4. If the CLI or runner fails, classify the blocker, collect minimal sanitized evidence and stop the affected check. Do not bypass security controls or alter scripts to obtain a pass. Report CLI and runner readiness separately.
5. Check final Git status and confirm no tracked files were modified or staged and no local evidence or configuration is tracked. Preserve local evidence without overwriting prior runs.

## Restrictions
- No corporate application navigation, SSO, agent execution, internal package distribution or Step 4.3.3 replay.
- No authentication state, cookies, tokens, credentials, corporate URLs or raw sensitive evidence in the report.
- No changes to source, test scripts, agent definitions, dependencies, lockfiles, security settings or Git ignore rules.
- No commit or push.
- Distinguish PowerShell constrained-language wrapper errors from underlying command/test results using independent evidence where possible. Do not infer success from ambiguous output.
- Do not fabricate results. Mark unverified checks as NOT RUN or BLOCKED.

## Required report (English)
Provide a concise Markdown report in the following format; keep any saved copy in a verified Git-ignored local directory with a unique filename.

| Check | Expected | Actual | Status (PASS/FAIL/BLOCKED/NOT RUN) |
|---|---|---|---|
| Fresh clone / approved commit | Matching baseline | | |
| Node.js / npm | Supported versions | | |
| Dependency installation | Successful locked install | | |
| Playwright Test / CLI | Locked versions verified | | |
| Three CLI agents | Visible/selectable | | |
| Browser preflight | Approved browser launches | | |
| Public CLI snapshot | Expected page confirmed | | |
| Public smoke discovery | Exactly one test | | |
| Public smoke execution | 1 passed, 0 failed, 0 skipped | | |
| Git integrity | No unexpected changes or tracked evidence | | |

Include verification date, OS, tool versions, short commit ID, browser/channel, sanitized commands and evidence locations, blockers and recommended next action. Avoid personal identifiers and internal URLs.

Overall decision: READY FOR STEP 4.3.3 only if every required check passes; otherwise NOT READY with explicit blockers. Readiness does not authorize corporate replay or establish fresh-clone corporate scenario reproducibility.

Stop after Step 4.3.2 and await approval.
