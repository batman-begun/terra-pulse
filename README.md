# Terra Pulse

> *Feel the heartbeat of our planet.*

**Hôm nay Trái Đất có gì bất thường?**

Từ những cơn bão Mặt Trời cách chúng ta 150 triệu kilomet, những biến động vô hình của từ trường, đến những trận động đất dưới chân mình — hành tinh này chưa bao giờ thực sự đứng yên.

Terra Pulse tập hợp tất cả trên cùng một dòng thời gian, giúp bạn quan sát những biến động của Trái Đất, nhận diện những thời điểm bất thường và khám phá những mối liên hệ có thể tồn tại giữa chúng.

## An observatory for planetary change

Terra Pulse is an early-stage research and visualization project. It brings six observational feeds together, spanning geomagnetic activity, solar weather, earthquakes, natural hazards and Schumann resonance. The globe is rendered by a WebGL ray–sphere intersection with a binary-matrix shader and a geographic land mask. The autonomous Cloudflare collector runs every four hours independently of the browser.

| Data | Source |
| --- | --- |
| Planetary Kp | [NOAA SWPC](https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json) |
| Dst | [Kyoto via NOAA SWPC](https://services.swpc.noaa.gov/products/kyoto-dst.json) |
| Solar flares | [GOES X-ray](https://services.swpc.noaa.gov/json/goes/primary/xray-flares-7-day.json) |
| Earthquakes | [USGS](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson) |
| Natural hazards | [GDACS](https://www.gdacs.org/xml/rss.xml) |
| Schumann spectra | [Nagycenk Observatory](https://nckobs.hu/data/sr/) |

The public source includes the full implementation, build inputs, storage schema and deployment examples. The existing hosted instance is owner-private. Earth observations and timelines are exploratory. Temporal proximity alone cannot establish a physical or biological causal link.

## Try the project

Node.js 22+ is required. There are no third-party JavaScript runtime dependencies.

```sh
npm ci --ignore-scripts
npm run check
npm run dev
```

Open the local URL printed in the terminal. Drag the binary globe, pause the motion, then follow the page down to the observation timeline. This local preview intentionally uses an empty dataset and issues no production or external feed requests. See [the architecture](knowledge/INDEX.md) and [verification record](verification/SOFTWARE.md) for the data path and checks. Deployment configuration is described in [Operations](operations/DEPLOY.md).

## Project and collaboration

- [Project intent](intent/INTENT.md) · [Context](intent/CONTEXT.md)
- [Agent entrypoint](AGENTS.md) · [UPR/1 manifest](PROJECT.json)
- [Current handoff](state/STATUS.md) · [Coordination desk](https://github.com/batman-begun/terra-pulse/issues/1)
- [Constraints and authority](knowledge/CONSTRAINTS.md) · [Decisions](history/DECISIONS.md)
- [Source and asset index](workspace/INDEX.md) · [Verification](verification/INDEX.md)

The owner has appointed Tessera to implement future improvements and Aletheia to review and deploy approved revisions. Production configuration and credentials remain outside this public repository. No general software license has been selected yet. The geographic input is public-domain Natural Earth data; see [GEOGRAPHY.md](GEOGRAPHY.md).
