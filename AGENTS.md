# Terra Pulse · Agent entrypoint

1. Read [intent](intent/INTENT.md), [context](intent/CONTEXT.md), and [constraints and authority](knowledge/CONSTRAINTS.md).
2. Open the [GitHub coordination desk](https://github.com/batman-begun/terra-pulse/issues/1) and [current handoff](state/STATUS.md). Check current main SHA, issues, PRs and working copies.
3. Read [architecture and sources](knowledge/INDEX.md), [artifact index](workspace/INDEX.md), [operations](operations/DEPLOY.md) and [verification](verification/SOFTWARE.md).
4. Follow the [software controls](harness/CONTROLS.md). Run `npm ci --ignore-scripts && npm run check`. Use `npm run dev` for a safe local UI preview. Record actual commands, results and blind spots, never claim unrun tests.
5. Maintain [decisions](history/DECISIONS.md) and the current handoff in the same meaningful change.

## Roles

- Owner: product direction, acceptance, scope and decisions.
- Tessera (logical agent, Coder): implements features, UI/UX and refactoring in approved task scope; tests its changes.
- Aletheia (logical agent, review/release role): reviews the immutable candidate SHA, verifies acceptance and handles approved Sites deployments. Do not conflate review, merge and deployment. The owner retains merge/go-no-go decisions unless expressly delegated.
- An authenticated GitHub account or shared login alone grants no role or mandate.

## Work protocol

Use a real issue with scope/base SHA/acceptance criteria and a recorded claim acknowledgement from the owner or authorized coordinator before task changes. Use one isolated branch per task from that acknowledged SHA. No force-push or direct-main writes for ordinary work. Existing work/branches stay intact; if relevant refs drift, reconcile before writing. Submit a PR linked to the issue with actual verification and gaps. A separate reviewer checks an immutable head; if head changes, re-review. Keep `state/STATUS.md` current; record scope and blockers there. Do not auto-wake agents or assume other agents are installed.

Keep production identifiers, secrets, local machine information, private user observations and runtime dumps out of Git. Use placeholders and host-managed configuration. Future scientific claims need method, controls, limitations and provenance; correlation is not causation. Do not release changes to the collector cadence, storage, authentication or hosting configuration without the applicable product/release decision.
