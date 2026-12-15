Investigate and repair the failing Playwright E2E test `cli-ask-agent-healer-poc.spec.ts` using the approved test plan `specs/cli-ask-agent.md`.

**Objective**

Identify the actual cause of the test failure, repair confirmed test implementation issues and verify the repaired test through actual execution.

**Requirements:**

- Review the approved test plan and failing test script.
- Inspect the available failure report and execution evidence.
- Identify and classify the failure.
- Use the locally installed Playwright CLI to explore the actual application and validate relevant UI elements.
- Derive the repair from current application behavior and UI evidence.
- Do not use the original passing test or Git history as a source for the repair.
- Repair only confirmed test implementation issues.
- Use stable Playwright locators.
- Preserve all original business steps, assertions and expected results.
- Re-execute the repaired test using headed Chrome and interactive SSO.
- Request my assistance when manual authentication is required.
- Verify the final result using actual Playwright Test Runner output and structured test results.
- Preserve the original failure evidence.
- Limit automatic repair attempts to three.

**Known limitations:**

- PowerShell constrained-language wrapper errors may occur despite successful browser operations.
- Browser console errors were previously observed but remain unexplained.
- Distinguish terminal integration errors from actual test failures.

**Restrictions:**

- Do not use MCP tools.
- Do not modify the original passing test.
- Do not modify the approved test plan.
- Do not remove or weaken assertions.
- Do not skip failing steps or tests.
- Do not conceal application defects.
- Do not save or export authentication state.
- Do not modify corporate security settings.
- Do not install additional packages or browsers.
- Do not commit or push corporate-specific artifacts.
- Do not fabricate execution results.

**Final report:**

1. Original failure classification
2. Root cause
3. UI exploration evidence
4. Changes made
5. Original and repaired locator
6. Number of repair attempts
7. Final execution result
8. Assertion preservation confirmation
9. Remaining limitations and blockers

Proceed with test investigation, healing and verification only.
