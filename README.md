# CleanAir Routes Live

**Silicon Valley Buildathon 2026 · Chennai, India**

**I need to arrive by 7:39 pm. Which route should I take? What changes if I can leave later?**

[Try the guided demo](https://cleanair-routes-live.bonnyreed36.chatgpt.site/?demo=1) · [Plan a trip](https://cleanair-routes-live.bonnyreed36.chatgpt.site/) · [Explore city forecasts](https://cleanair-routes-live.bonnyreed36.chatgpt.site/explore.html)

CleanAir Routes Live compares walking or cycling routes across seven hourly departures. Move the arrival deadline to see which trips still fit and how much estimated particulate exposure changes. The green bar shows the lowest estimated dose among the feasible candidates.

## One walk, two deadlines

Open the guided demo and choose each arrival time. This example uses a fixed Chennai forecast from 20 December 2025, starting at 19:00 IST.

| Choice | Leave | Arrive | Estimated PM2.5 dose | Reduction vs. baseline |
| --- | --- | --- | ---: | ---: |
| Shortest path at first departure | 19:00 | 19:39 | 84.08 µg | — |
| Arrive by 19:39 | 19:00 | 19:39 | 81.66 µg | 2.9% |
| Arrive by 22:39 | 22:00 | 22:39 | 66.20 µg | 21.3% |

Changing streets accounts for the first 2.42 µg difference. The larger reduction requires three hours of flexibility. This is one modelled example. It excludes exposure while waiting.

## How we built the planner

1. **Choose a baseline.** We used the shortest trip at the first departure so every alternative has the same point of comparison.
2. **Compare routes and times.** For each of seven hourly departures, we calculated up to three paths based on distance, estimated dose, and a compromise between the two.
3. **Apply the deadline.** We excluded trips that arrive late and selected the lowest estimated dose among the remaining options. Earlier arrival breaks a tie.
4. **Make the result easy to check.** Select a bar to inspect a different departure. Move the deadline to see which options still fit. The city dashboard also shows how exposure changes along a fixed path.

## Project files

- **planner.js** handles the map, trip selection and seven departure searches.
- **window.js** applies deadlines and chooses the lowest-dose candidate.
- **live.js** combines station data with a daily pattern and CAMS forecasts, estimates concentrations on roads and searches the 120,470-junction graph.
- **explore.html** includes Tamil and English advice, city trends and per-route charts.

## Run locally

From the project folder, run `python -m http.server 8000`. Open [the demo](http://localhost:8000/?demo=1) or [the live planner](http://localhost:8000/). No build or API key is required for the model feed.

Run both suites with Node 18 or newer.

```sh
node test.cjs
node deadline.cjs
```

The first suite checks 48 replay scenarios and two invalid trips. The second checks 80 deadline cases across four destinations, two modes and ten time allowances. It verifies that every recommendation fits, no tested feasible option has a lower estimated dose, and adding flexibility never worsens the best estimate.

## Limits and data sources

The planner uses constant speeds and mode-specific breathing rates. Dose is the sum of estimated concentration × time × breathing rate across road segments. Each trip uses the departure-hour forecast. Coarse air data cannot establish street-level accuracy. Road access, delays and actual breathing rates may vary. These tests validate planning logic, not health outcomes.

The planner labels live model, sensor-assisted, saved and historical data. For optional sensor access deploy the worker with OPENAQ_KEY stored as a server-side secret and configure its allowed origins. Keep API keys out of browser files. If the proxy is unavailable the app tries Open-Meteo, then saved data or a dated replay.

## Credits

Reused components from [CleanAir Routes](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60) include the road graph, routing engine, air data integration, forecast and replay data, and city dashboard.

Roads and map tiles © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Air data from [OpenAQ](https://openaq.org/) and [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) using Copernicus CAMS. Maps use [Leaflet](https://leafletjs.com/) and charts use [Chart.js](https://www.chartjs.org/).
