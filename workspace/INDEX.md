# Source and artifact index

- [Architecture](../knowledge/INDEX.md) is the canonical module map.
- Application sources: `page.html`, `entry.html`, `entry.css`, `globe.js`, `land.png`, `build.cjs`, `server.mjs`, `collector.mjs`.
- Deployment inputs: [schema](../operations/schema.sql), [collector config example](../operations/wrangler.example.toml), [.openai example](../.openai/hosting.example.json), [.env example](../.env.example).
- Generated `dist/server/index.js` is reproducible from versioned inputs with `npm run build`. It is intentionally ignored.
- Asset: `land.png`, a 1440×720 PNG mask derived from Natural Earth public-domain data distributed with QGIS. [Provenance](../GEOGRAPHY.md). Binary glyphs and human shapes are rendered in code, no external proprietary texture or tangle of dependent files.
- Previous deployed Sites source version 3 is the visual/import baseline. Its private release locator and deployment configuration are retrievable by an authorized operator in Sites. Public source intentionally does not link to those private resources.
- Runtime snapshots are fetched and cached in D1, not versioned.

To reproduce the representative entry scene, run the local preview steps in the [README](../README.md); view the globe and two glyph figures. The full runtime can be recreated with the [Operations guide](../operations/DEPLOY.md).
