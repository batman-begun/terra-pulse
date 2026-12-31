# Operations and delivery

## Configuration

This repo owns the complete build source. Live configuration and credentials remain in the existing owner-private Sites / Cloudflare account and operator-controlled secret bindings. Never publish its private IDs, account endpoints or credentials in GitHub. No automatic deployment on GitHub pushes.

| Runtime | Required configuration |
| --- | --- |
| Collector Worker | `DB` D1 binding, `KEY` secret, Cloudflare Cron |
| Sites Worker | `PULSE_URL` collector HTTPS URL, `PULSE_KEY` matching secret, private Site project manifest |
| Local dev | Node 22+, no secret needed, empty dataset route |

The current collector has Cron `50 3,7,11,15,19,23 * * *` UTC (02:50, 06:50, 10:50, 14:50, 18:50 and 22:50 Asia/Ho_Chi_Minh). The public example reproduces that schedule.

## Fresh instance (optional)

1. Create a Cloudflare D1 database and apply [schema.sql](schema.sql). Use a local copy of the example collector config, replace its D1 ID/name and keep that copy out of Git. If using Wrangler, keep the example file next to the copy and its `main` relative path intact. Install Wrangler via its supported distribution if needed.
2. Configure a strong generated secret as Worker `KEY` through Cloudflare's secret manager. Deploy `collector.mjs` and configure the four-hour trigger. Verify D1 feed status after an actual run.
3. Build the Site with `npm ci --ignore-scripts && npm run check`. Create a private Sites project and copy `.openai/hosting.example.json` to `.openai/hosting.json` with its actual project ID, in the private deployment checkout only. Set server-side `PULSE_URL` and `PULSE_KEY` through Sites environment settings.
4. Package `dist/server/index.js` and the private manifest and deploy with the supported Sites source/version workflow. Keep the source revision and production audience verified; never add the private manifest to the public repo.

## Existing private production (normal review/deploy path)

1. Tessera submits a PR. Aletheia checks the immutable candidate SHA, verifies tests and scope, and records review evidence. Confirm owner go/no-go and merge permission, check the merged revision.
2. Retrieve the current Terra Pulse Site from authorized Sites tooling and open its private source checkout. Preserve its existing project identity, audience, config and rollback version. The prior live `server.mjs` held the collector endpoint; during the first deployment of this import, configure `PULSE_URL` from that verified private runtime plus the already stored `PULSE_KEY` (without logging values). No new collector or database is needed.
3. Copy/build the reviewed source into the Sites checkout with its private configuration retained. Use the supported source synchronization and private deployment flow. Deploy `collector.mjs` only for explicitly scoped collector changes. For the first GitHub release, confirm `PULSE_URL` is configured before publication. Never duplicate the collector trigger.
4. Verify production serves the right version and `/pulse` has six status rows or explicit source errors, current `checked` and `ok` stamps, Schumann PNG when available, and no secrets in HTML/JSON/logs. Record candidate SHA, site version, check outcomes and rollback locator in access-controlled deployment records. Public handoff may record release status and public source SHA without exposing private production information.

## Recovery and data handling

On a Site regression, deploy the prior known-good private Site version from version history and verify /pulse. On collector failure, inspect Worker invocation logs, Cron configuration and D1 rows; preserve the last good cached body. Before schema changes export/back up the database privately and test the migration and recovery in a separate instance. The current database has latest snapshots only and can be rebuilt from upstream feeds; unrecoverable prior rolling windows are a limitation. Do not delete data or alter production bindings as part of routine UI work. No backup/restore drill was run at genesis.
