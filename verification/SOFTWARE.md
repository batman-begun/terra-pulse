# Bootstrap verification · 2026-12-31

Scope: initial GitHub source import of existing Sites version 3. Sanitized deployment configuration is behaviorally compatible once configured. The generated bundle is not stored in source control.

## Executed locally

| Command | Status | Evidence |
| --- | --- | --- |
| `npm install --package-lock-only --ignore-scripts --offline --no-audit --no-fund` | PASS (0) | Dependency-free lockfile generated |
| `npm run check` | PASS (0) | Build succeeded; four Node contract tests passed |
| `python /path/to/upr.py check . --strict` | PASS (0) | Zero errors; structural-only warning about substantive review |
| `npm ci --ignore-scripts --offline --no-audit --no-fund && npm run check` | PASS (0) | Clean dependency installation, build and 4/4 contracts |
| Node Worker response comparison against Sites v3 source | PASS (0) | HTML response byte-identical; only private routing configuration/build setup changed |
| `git diff --cached --check` and staged-file pattern scan | PASS (0) | No whitespace errors or matches for selected private URLs/ID, email and credential patterns; not a comprehensive secret audit |

Node v24.24.0; Python 3.12.16. Contract tests exercise source assembly and syntax, visible page controls, proxy configuration and error behavior, collector authorization, six successful simulated feed writes and retention after upstream failure. Tests use sample data/credentials and fake D1; no sensitive data or live network call.

## Known prior observations

Previous owner-private Sites v3 deployment was reported successful. Earlier WebGL shader compiled/rendered in headless EGL. One infrastructure collection test produced entries without error for all six sources. These are observations from the previous live baseline, not fresh production UAT of this repo. The four-hour trigger was read back. No production changes were made during this import.

## Not run / limits

- Independent reviewer replay, real browser interactions across mobile/desktop, accessibility, full network/production auth tests, sustained Cron cadence and disaster-feed data-quality assessment are NOT_RUN for this import.
- GitHub Actions is configured; execution result and branch protection must be verified separately.
- Tests do not validate research causality or the statistical properties of the observation data.
- First release from GitHub requires configured PULSE_URL in the private Site (the preceding deployed version used a literal endpoint) and smoke checks. No current production deployment was made or altered for import.

## Reproduce

Run `npm ci --ignore-scripts && npm run check`. Use `npm run dev` to inspect the entry scene and data-empty state. Follow [operations](../operations/DEPLOY.md) for authenticated live checks and recovery.
