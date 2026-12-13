# CleanAir Routes Live

**Would a slightly longer walk reduce your exposure to air pollution?** Compare three ways across Chennai, then see how the estimated PM2.5 dose changes if you leave later.

## Try the planner

Run `python -m http.server 8000` from this directory. No build or package installation is required.

- [Live planner](http://localhost:8000/) · Pick two map points inside the highlighted area or select **Try a sample trip**.
- [Reproducible demo](http://localhost:8000/?demo=1) · Open a sample walk using the historical forecast from 20 December 2025. Map tiles require internet access.

Select **Walk** or **Cycle**, then choose a route. Each chart compares the same path at the selected hour and six later hourly departures in Indian Standard Time. Select a bar to replan within the departure slider’s range.

| Choice | How the planner selects it |
| --- | --- |
| Shortest | Minimum travel time at a fixed speed for the selected mode |
| Recommended | Lowest estimated dose among the tested candidates within 25% of the shortest travel time |
| Cleanest | Minimum estimated inhaled PM2.5 mass for the selected departure |

The same path can win more than one category. The planner estimates concentration on each road segment using nearby stations and road type. It multiplies concentration by the time spent on that segment and a mode-specific breathing rate, then sums across the trip.

## What changed for the Silicon Valley Buildathon

The departure chart originally followed the balanced path even after a different route was selected. Each route now has its own six-hour comparison, estimated index and advice. The planner also shows extra minutes and estimated dose saved against the shortest trip. A direct demo link and regression tests make comparisons repeatable.

### Sample walk from the historical demo

| Route | Time | Estimated dose |
| --- | ---: | ---: |
| Shortest | 38.2 min | 84.08 µg |
| Cleanest | 38.3 min | 81.66 µg |

The estimated difference is 2.42 µg (2.9%). This is a model comparison for one trip. It does not establish a measured health benefit.

Run `node test.cjs` with Node 18 or newer. The 48 replay scenarios cover four destinations, two travel modes, three departure times and two traveller profiles. Tests check the time limit, route ordering, chart and route agreement, and minimum-dose departure. Two more checks cover invalid trips.

## Data and limitations

The live planner combines recent observations where available with Open-Meteo CAMS model data. It uses recent levels and daily patterns for a 48-hour outlook. Check the status indicator for live, saved or replay data. Historical benchmark scores do not measure live forecast accuracy. Local pollution, breathing rates and travel times can differ from these estimates. Check road access before travelling.

OpenAQ is optional. Keep credentials in the server-side worker secret `OPENAQ_KEY`. Set only the proxy URL in config.js. Leave both settings empty for model-only use.

## Credits

This edition adapts the [earlier CleanAir Routes prototype](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60). The starting files include the route engine, road graph, live data integration, forecast and replay data, and interface.

Roads and map tiles © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Air data from [OpenAQ](https://openaq.org/) and [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) using Copernicus CAMS. Maps use [Leaflet](https://leafletjs.com/) and charts use [Chart.js](https://www.chartjs.org/).
