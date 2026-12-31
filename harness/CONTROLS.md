# Software controls

| Gate | Accountable role | Control | State / gap |
| --- | --- | --- | --- |
| G0 | Owner + scoped Coder | Intent and AC-01–06; UPR manifest and task desk | Local structural check recorded in verification; semantic acceptance remains owner |
| G1 | Coder | Clean dependency lockfile, `npm ci --ignore-scripts`, `npm run build`, no private config in tracked tree | Local pass (see record). CI workflow included; required branch status checks not verified |
| G2 | Coder, then reviewer | `npm test`: HTML/JS generation, proxy and auth negative cases, mock six-source scheduled collector and failure retention | Local pass. Browser/mobile and provider-live checks required for future release; mock D1 is not production D1 |
| G3 | Aletheia | Review immutable PR SHA, data/privacy, runtime costs, input and output handling, dependency/config changes, test adequacy | Procedural only; independent import review NOT_RUN |
| G4 | Owner + Aletheia | Authorized deployment into existing private Site; confirm configuration, source revision, smoke/health checks, rollback target | No deployment during bootstrap. Future release gate as described in operations |

Code review checks source vs generated output, verifies that empty or stale feeds cannot be interpreted as quiet observations, tests collector failures, and checks that credentials or production URLs cannot reach public Git or client HTML. Keep dependency changes minimal. Never silently alter tests to pass PR review, and never use real production credentials for tests.

No branch protection, required approval count or protected production environment is claimed as externally enforced. A protected review/merge setup may be proposed separately. GitHub Actions is configured for build/tests only; it neither schedules ingestion nor deploys.
