# CLI Planner Agent — Agent Hub E2E PoC

Explore Agent Hub using the locally installed Playwright CLI and the existing project configuration.

**Business Scenario: Ask an Existing Agent a Simple Question**

A user selects an existing agent, starts a new conversation, submits the question "What is Python?" and receives a completed response without any visible execution error.

**Requirements:**

- Use the Agent Hub URL configured in the local `.env` file.
- Use Playwright CLI for actual browser exploration.
- Launch the browser in headed mode.
- Discover the actual navigation flow and UI elements dynamically.
- If interactive SSO authentication is required, pause and ask me to complete it.
- Resume exploration after authentication.
- Perform the business scenario in the actual application.
- Observe how the application indicates that the response has completed.
- Verify that a non-empty response is displayed and no visible execution error is reported.
- Generate a Markdown test plan based on actual exploration.
- Clearly distinguish expected results from observed behavior.
- Save the test plan using the repository's documented local-only artifact convention.

**Restrictions:**

- Do not use MCP tools.
- Do not install additional packages.
- Do not generate automation test scripts at this stage.
- Do not create, modify, publish or delete any agent configuration.
- Do not evaluate the exact wording or semantic accuracy of the LLM response.
- Do not modify corporate security settings.
- Do not commit or push any corporate-specific artifacts.
- Report any blockers, assumptions and terminal integration errors separately.

Proceed with test planning only.
