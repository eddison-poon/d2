# Copilot Prompt — Healthcheck Scenario Name Markup Compatibility Fix

## Background
The latest Healthcheck refresh failed validation for both configured Cucumber HTML reports (HK Ideation v2 and HK PoC v2) with "Unsupported execution name markup." Read-only investigation reported that all 55 scenario names in each report are wrapped in a div with class="ellipsis", whereas the current parser expects plain text after the scenario label. Previous verified snapshots were preserved. No step-count mismatches were found during preliminary inspection.

## Objective
Implement a minimal backward-compatible Healthcheck parser fix supporting the observed scenario-name markup without weakening validation.

## Tasks
1. Inspect the current Healthcheck parser, existing tests, and both configured local reports. Identify the exact failing function and actual HTML structure before editing.
2. Preserve support for existing plain-text scenario names. Add narrowly scoped support for the observed div.ellipsis wrapper in the scenario-name location. Extract the complete name, preserve existing normalization and entity decoding semantics, and avoid including unrelated labels, steps, or duplicated text.
3. Continue rejecting unsupported, ambiguous, malformed, or empty name markup under existing validation rules. Do not broadly strip arbitrary HTML or suppress validation errors.
4. Preserve all existing scenario/step count reconciliation, execution status rules, failed-scenario extraction, snapshot schema, and snapshot protection.
5. Add focused automated tests for legacy plain text, the observed wrapper, whitespace and escaped entities, multiple scenarios, failed scenario names, and malformed or ambiguous markup. Verify existing negative tests still pass.
6. Run the relevant existing Python and Node test suites and git diff --check.
7. Validate both configured real reports locally using the parser or an existing non-writing validation path. Do not invoke the publishing refresh workflow or write snapshots. If no safe non-writing path exists, report the limitation rather than changing the workflow.
8. Compare fully validated counts with the preliminary report summaries below. Investigate and report any discrepancy; never hardcode expected production counts or force validation to pass.

| Environment | Preliminary passed | Preliminary failed | Total |
| --- | ---: | ---: | ---: |
| HK Ideation v2 | 55 | 0 | 55 |
| HK PoC v2 | 53 | 2 | 55 |

These are preliminary summary-card observations, not yet fully validated results.

## Constraints
- Scope changes to Healthcheck parser and relevant tests only; minimal documentation changes if necessary.
- Do not change source HTML reports, private configuration, report paths, dashboard layout, snapshot files, or Auto-Publish logic.
- Do not modify Q426 or Regression workflows or data.
- Preserve the four unconfigured Healthcheck environments unchanged.
- Do not run live refresh, commit, or push.
- Do not expose internal report contents or credentials in logs or test fixtures; use minimal synthetic fixtures.

## Deliverables
- Root cause and exact affected files/functions.
- Minimal implementation summary and changed files.
- Automated test results and git diff --check result.
- Local validation results for both reports, including total/passed/failed counts and any remaining blockers.
- Confirmation that existing snapshots and other modules remain untouched.

Stop for review before any Healthcheck refresh or publishing.
