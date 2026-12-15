Prepare a controlled locator failure experiment for the CLI Test Healer PoC.

Use the existing passing test `cli-ask-agent.spec.ts` as the baseline.

**Requirements:**

- Preserve the original passing test without modification.
- Create a local-only copy named `cli-ask-agent-healer-poc.spec.ts`.
- Intentionally modify exactly one stable UI locator in the copied test so that it no longer matches the actual application.
- Select a locator after authentication but before question submission.
- Preserve all original test steps, assertions and expected results.
- Execute only the copied test using headed Chrome and interactive SSO.
- Verify that the test fails specifically because of the modified locator.
- Preserve the failure report and relevant execution evidence.
- Verify that all corporate-specific artifacts are excluded from Git and are not already tracked.

**Restrictions:**

- Do not repair the intentionally introduced failure.
- Do not modify the original passing test.
- Do not introduce additional failures.
- Do not save or export authentication state.
- Do not modify corporate security settings.
- Do not install additional packages.
- Do not commit or push any changes.

Report the copied test path, execution result and failure evidence location.

Stop after confirming the controlled failure. Do not proceed with healing.
