# CleanAir Routes Live

**Silicon Valley Buildathon 2026 · Chennai, India**

**I need to arrive by 7:39 pm. Which route should I take? What changes if I can leave later?**

[Try the guided demo](https://meranjith28.github.io/CleanAir-Routes-Live/?demo=1) · [Plan a trip](https://meranjith28.github.io/CleanAir-Routes-Live/) · [Explore city forecasts](https://meranjith28.github.io/CleanAir-Routes-Live/explore.html)

CleanAir Routes Live compares walking or cycling routes across seven hourly departures. Move the arrival deadline to see which trips still fit and how much estimated particulate exposure changes. The green bar shows the lowest estimated dose among the feasible candidates.

## One walk, two deadlines

Open the guided demo and choose each arrival time. This example uses a fixed Chennai forecast from 20 December 2025, starting at 19:00 IST.

| Choice | Leave | Arrive | Estimated PM2.5 dose | Reduction vs. baseline |
| --- | --- | --- | ---: | ---: |
| Shortest path at first departure | 19:00 | 19:39 | 84.08 µg | — |
| Arrive by 19:39 | 19:00 | 19:39 | 81.66 µg | 2.9% |
| Arrive by 22:39 | 22:00 | 22:39 | 66.20 µg | 21.3% |

Changing streets accounts for the first 2.42 µg difference. The larger reduction requires three hours of flexibility. This is one modelled example. It excludes exposure while waiting.

## How the planner works

1. **Choose a baseline.** The planner uses the shortest trip at the first departure so every alternative has the same point of comparison.
2. **Compare routes and times.** For each of seven hourly departures, the planner compares the shortest, balanced and lowest-dose choices. The balanced and lowest-dose choices can share the same path.
3. **Apply the deadline.** The planner excludes late trips and selects the lowest estimated dose among the remaining options. Earlier arrival breaks a tie.
4. **Make the result easy to check.** Select a bar to inspect a different departure. Move the deadline to see which options still fit. The city dashboard also shows how exposure changes along a fixed path.

## Project files

- **planner.js** handles the map, trip selection and seven departure searches.
- **window.js** applies deadlines and chooses the lowest-dose candidate.
- **live.js** combines station data with a daily pattern and CAMS forecasts, uses a city-wide PM2.5 estimate, adjusted by road type, and searches the 120,470-junction graph.
- **explore.html** includes Tamil and English advice, city trends and per-route charts.

## Run locally

From the project folder, run `python -m http.server 8000`. Open [the demo](http://localhost:8000/?demo=1) or [the live planner](http://localhost:8000/). No build or API key is required for the model feed.

Run both suites with Node 18 or newer.

```sh
node test.cjs
node deadline.cjs
```

**These tests check planning logic only.** They do not measure forecast accuracy or real-world exposure.

The first suite checks 48 replay scenarios and two invalid trips. The second checks 80 deadline cases across four destinations, two modes and ten time allowances. It verifies that every recommendation fits, no tested feasible option has a lower estimated dose, and adding flexibility never worsens the best estimate.

## Limits and data sources

The planner uses constant speeds and mode-specific breathing rates. Dose is the sum of estimated concentration × time × breathing rate across road segments. Each trip uses the departure-hour forecast. Coarse air data cannot establish street-level accuracy. Road access, delays and actual breathing rates may vary. Each available station estimate has equal weight because the distance exponent is zero.

The planner labels live model, sensor-assisted, saved and historical data. For optional sensor access deploy the worker with OPENAQ_KEY stored as a server-side secret and configure its allowed origins. Keep API keys out of browser files. If the proxy is unavailable the app tries Open-Meteo, then saved data or a dated replay.

### OpenAQ proxy deployment

GitHub Pages serves the web app. The proxy runs separately on Cloudflare. Run `node worker/test.mjs` for mocked request checks. From the connected Cloudflare account, deploy the Worker using `npx wrangler deploy --config worker/wrangler.jsonc` after confirming the existing Worker name and secret. Copying the JavaScript alone leaves the required bindings missing and sensor requests will return 503.

The Worker code accepts only listed origins, Chennai station discovery and recent sensor-hour requests. It limits each client to 32 requests per minute and sets a shared threshold of 48 per minute per Cloudflare location. These limits are approximate. Origin checks alone cannot protect the API quota. See [Cloudflare rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

## Credits

Reused components from [CleanAir Routes](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60) include the road graph, routing engine, air data integration, forecast and replay data, and city dashboard.

Roads and map tiles © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Air data from [OpenAQ](https://openaq.org/) and [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) using Copernicus CAMS. Maps use [Leaflet](https://leafletjs.com/) and charts use [Chart.js](https://www.chartjs.org/).
