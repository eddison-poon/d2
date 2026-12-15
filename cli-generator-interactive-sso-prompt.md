Confirmed. You may execute the test in the UAT environment and create one new conversation per test execution.

However, use interactive SSO authentication instead of saving or reusing an authentication state file.

- Launch the Playwright Test Runner in headed mode using an available, supported browser.
- Pause execution when interactive SSO authentication is required.
- Allow me to complete the login, MFA and any required terms acknowledgment manually.
- Resume the test execution after I confirm that authentication is complete.
- Do not save or export authentication state, cookies or session tokens.
- Do not modify corporate security settings.
- Do not install additional packages or browsers without approval.
- Preserve the approved test plan and all expected results.
- Make only the necessary changes to support interactive authentication.

Proceed with test execution, investigate and repair confirmed test implementation issues, and report the actual execution results and any unresolved blockers.
