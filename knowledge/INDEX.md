# Architecture and knowledge

## Components

| Component | Files | Responsibility |
| --- | --- | --- |
| Public page source | `page.html`, `entry.html`, `entry.css` | Product copy, timeline, filters, source status, JSON export |
| Globe | `globe.js`, `land.png`, `GEOGRAPHY.md` | WebGL perspective sphere intersection, geographic mask, binary glyph shading, drag, pause and reset; canvas fallback |
| Build | `build.cjs`, `package.json`, `package-lock.json` | Merge templates, embed map, validate inline JS syntax, generate `dist/server/index.js` |
| Site backend | `server.mjs` | Serve built HTML and same-origin `/pulse`; fetch collector using server-side PULSE_URL/PULSE_KEY |
| Collector | `collector.mjs` | Parallel HTTP requests triggered by infrastructure cron; normalize six feeds; persist current result and status; authenticated read endpoint |
| Storage | `operations/schema.sql` | D1 `feeds` holds one latest successful body per source, last successful retrieval, latest observed time, last check and error |
| Operator | `operations/DEPLOY.md` | Configuration, release, health and recovery |

```mermaid
flowchart TD
  C["Four-hour Cloudflare Cron"] --> W["Collector Worker"]
  U["Six external sources"] --> W
  W --> D["D1 snapshot cache"]
  D --> W
  W -->|"Authenticated HTTPS"| S["Sites Worker"]
  S -->|"Same-origin /pulse"| UI["Browser"]
```

The source URLs are declared in the collector and embedded at build time. The browser only reads the Site API. The production collector runtime and Sites Worker are distinct deployments. The Site environment contains the configured collector HTTPS address and the read secret, the collector `KEY` is the same secret, and `DB` is a separately provisioned D1 binding. The worker endpoint rejects an absent or mismatched secret.

## Feed data contract

Each cached row has `id` (0–5), `checked`, `ok`, `latest` (milliseconds since Unix epoch, source timestamp semantics vary), `body` (serialized rows or base64 PNG) and `error` (nullable string). The last good body is kept on subsequent failed pulls. The UI flags stale source and stale observation timestamps separately. Data rolling windows depend on provider.

| ID | Provider | Data and units | Interpretation caveat |
| --- | --- | --- | --- |
| 0 | NOAA | Kp, dimensionless three-hour index | Planetary geomagnetic activity, not a magnetic field spectrum |
| 1 | Kyoto via NOAA | Dst, nT, hourly | Ring-current-related geomagnetic disturbance index |
| 2 | GOES | X-ray flare peak UTC timestamp and class | Flare timing is distinct from time of geomagnetic impact |
| 3 | USGS | Earthquake event UTC timestamp, magnitude, label, source URL | Earthquake catalog magnitude is not local field amplitude |
| 4 | GDACS | RSS title, event type, update/publication timestamp and alert level | Alert measures consequences and report timing, not magnitude of magnetic disturbance |
| 5 | Nagycenk | Latest Schumann PNG and HTTP Last-Modified | Image from one station; no numerical spectrum extraction |

The public site view uses GMT+7 as its presentation timezone and filters magnitudes M≥5 by default. It currently highlights flare classes M and X and Kp≥5. These are screening choices for exploration. Source event coverage and timestamps are uneven. Missing and stale data are distinct from quiet conditions.

## Research boundaries

HYP-001 (hypothesis): Some events or measurements across planetary systems may correlate above expected chance. A later study could use prespecified windows and controls; no such study is implemented here. Competing causes and reporting latency must be considered. The project has no personal physiology dataset and no demonstrated causality. Kp/Dst do not directly measure Schumann resonance. The current database maintains only the newest successful snapshot per feed rather than a historical pulse archive.
