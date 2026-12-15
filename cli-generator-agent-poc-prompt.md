# CLI Generator Agent — E2E PoC

Use the approved test plan `specs/cli-ask-agent.md` to generate and execute a TypeScript Playwright E2E test.

**Objective**

Automate the business scenario "Ask an Existing Agent a Simple Question" using the actual application behavior discovered by the CLI Test Planner.

**Requirements**

- Read the approved test plan and existing Playwright configuration.
- Use the locally installed Playwright CLI to inspect and validate actual UI elements.
- Reuse the existing authorized Chrome CLI session for browser exploration where appropriate.
- Determine a supported browser and authentication approach for the Playwright Test Runner. Do not assume that the CLI session is automatically shared with the Test Runner.
- Request my assistance if interactive SSO or terms acknowledgment is required.
- Generate an executable TypeScript Playwright test.
- Use stable locators derived from actual UI evidence.
- Use the observed response lifecycle to determine appropriate synchronization and completion assertions.
- Verify that a new conversation is created.
- Submit "What is Python?" exactly once per test execution.
- Verify that the response completes, contains non-whitespace content and displays no visible execution error.
- Execute the generated test using the existing Playwright Test Runner.
- Investigate and repair confirmed test implementation issues.
- Save the generated script using the documented local-only artifact convention.

**Known limitations**

- PowerShell constrained-language wrapper errors may occur despite successful browser operations.
- Bundled Chromium was unavailable during planning.
- Edge launch failed during planning.
- The existing headed Chrome CLI session was successfully used.
- Browser console errors were observed but their causes remain uninvestigated.

Distinguish terminal integration errors, browser launch issues, authentication issues, test implementation failures and application defects.

**Restrictions**

- Do not use MCP tools.
- Do not install additional packages or browsers without approval.
- Do not modify the approved test plan or weaken its expected results.
- Do not use hardcoded CLI element references in the generated script.
- Avoid arbitrary fixed waits.
- Do not evaluate the semantic accuracy or exact wording of the LLM response.
- Do not create, modify, publish or delete agent configurations.
- Do not modify corporate security settings.
- Do not expose credentials, authentication state or corporate URLs.
- Do not commit or push corporate-specific artifacts.
- Do not fabricate execution results.

Report the generated script path, locator strategy, authentication approach, execution results, repairs performed and unresolved blockers.

Proceed with test generation and execution only.
