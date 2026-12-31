# Constraints and authority

## Approved appointments (2026-12-31, owner instruction)

| Logical role | Scope | Decision / release authority |
| --- | --- | --- |
| Owner | Product purpose, scope, milestones and acceptance | Final go/no-go and merge authorization unless delegated |
| Tessera | Implementation of future features, refactors and user experience | Make engineering choices within approved task scope, submit tests and PR; no independent release authority |
| Aletheia | Review exact candidate revisions and deploy approved builds to the existing Sites project | Review and release operator; no implicit product acceptance or self-approval |

Logical identities are owner-appointed and distinct from platform credentials. Separate agent GitHub accounts are unknown. Actual tool access for each agent must be verified in its execution environment. Appointment is standing role assignment; new work needs a scoped issue and claim acknowledgement via the [coordination desk](https://github.com/batman-begun/terra-pulse/issues/1).

## Constraints

- Public GitHub source and private hosted production are separate audiences. No production URLs/IDs, credentials, account metadata, personal information, local device details, private input or runtime data dumps in public commits or issues. Example config only.
- Secrets flow through platform secret bindings. No sharing production tokens with development or tests.
- Four-hour infrastructure Cron and server-side collection, independent of agents and user devices.
- Keep source provenance, data units, freshness and uncertainty legible. Do not imply a medical, seismic-prediction or causality claim.
- Preserve original concept copy and binary visual direction until the owner approves changes. The present implementation is provisional, so Tessera may propose refinements/refactors.
- Separate implementation, immutable revision review, merge and deployment. The owner explicitly authorized the initial public import to main. Ordinary future changes use task branches and PRs.
- No licensing claim for the software until owner chooses a license. Retain geographic asset provenance.
