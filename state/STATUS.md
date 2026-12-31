# Canonical handoff

**Date:** 2026-12-31. **Lifecycle:** active. **Readiness:** VERIFIED within the local bootstrap checks, with production equivalence and UAT limitations below.

## Baseline and active priority

The existing owner-private Sites instance is at version 3 (binary globe entry + six-feed timeline). The separate infrastructure collector runs on the approved four-hour Cron. A previous actual backend test populated all six feeds at one observation cycle. The current public source imports the live implementation, with production identifiers removed, the collector address configurable at runtime, clean-build support and contract tests. The live site has not been redeployed during this source import.

**Next accountable role:** Tessera (Coder). Owner expects subsequent features, UX/UI and potential refactoring through Tessera. No specific implementation ticket or exact scope was assigned at bootstrap. Start by reading this repo, noting current main SHA, proposing the first scoped change and obtaining issue/claim acknowledgement. The current owner-approved look is a provisional baseline; do not silently change its intent.

**Review/release:** Aletheia reviews the exact candidate revision and deploys accepted releases to the existing private Sites project; owner retains merge/go/no-go authority unless explicitly delegated. [Desk #1](https://github.com/batman-begun/terra-pulse/issues/1) is the canonical place to coordinate.

## Candidate backlog (unassigned)

- UI/UX revision, mobile accessibility, performance and possible refactor.
- Add usable historical archive for research (currently rolling latest snapshot cache).
- Extend direct measurements (solar wind/IMF, local/regional magnetometers, quantitative Schumann), with explicit data-source coverage and validation.
- Add meaningful anomaly detection with validated baselines and separate observation/event tracks.

## Gaps / next decision

- No full-browser production UAT or independent reviewer replay in this import. First release of public-repo code will need private configuration mapping and an authenticated smoke test.
- Public repository has no selected license, no confirmed branch protection, and no exercised PR/release approval workflow yet. Do not claim enforcement.
- No unattended AI pull/deploy schedule; backend collection is autonomous, deployment is a separate approved action.
- See [Verification](../verification/SOFTWARE.md) and [Operations](../operations/DEPLOY.md). No production deployment changes were made for the bootstrap.
