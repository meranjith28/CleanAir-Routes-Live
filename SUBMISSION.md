# CleanAir Routes Live | Which way, and when?

**Elevator pitch**

CleanAir Routes Live helps Chennai walkers and cyclists find a lower-exposure route and departure time that fits their arrival deadline.

## Inspiration

A citywide air reading leaves a commuter with a practical question. Can a small detour reduce exposure, or would leaving later make a bigger difference while still meeting the deadline?

## What it does

Pick two points in Chennai, choose walking or cycling, and adjust the arrival deadline. CleanAir Routes Live compares seven departures, marks late trips and explains the estimated dose difference against the shortest trip at the first departure.

## How the planner works

1. The planner uses the shortest trip at the first departure as the baseline.
2. It compares three route choices at each hourly departure. The balanced and lowest-dose choices can share the same path. Each route’s estimated dose depends on a city-wide PM2.5 estimate adjusted by road type, travel time and breathing rate.
3. The planner filters out late arrivals and ranks the remaining options by estimated dose.
4. Moving the deadline slider updates the map and departure chart.

## What testing revealed

The chart sometimes showed the balanced route after a user selected a different path. The dashboard now groups identical paths and gives each distinct route its own timeline. Automated checks verify that the first dose matches the selected card and that a more flexible deadline never increases the lowest estimated dose among the available options.

## Interactive walkthrough

[Open the demo](https://meranjith28.github.io/CleanAir-Routes-Live/?demo=1). Choose **Arrive by 19:39**. Only one departure fits. Its estimated dose is 81.66 µg against 84.08 µg for the shortest trip. Choose **Arrive by 22:39**. Four departures now fit and the 22:00 walk has the lowest estimate at 66.20 µg. Select an earlier bar to inspect the trade-off.

This 20 December 2025 replay illustrates a 21.3% estimated reduction for a flexible schedule. It excludes waiting exposure. The tests cover 48 route scenarios, 80 deadline cases and two invalid trips. These tests check planning logic only. They do not establish forecast or exposure accuracy. Field measurements are still needed to validate street-level differences.

## Built with

JavaScript, Leaflet, Chart.js, OpenStreetMap, Open-Meteo CAMS, optional OpenAQ, Node.js and ChatGPT Codex.

## Next step

Compare predicted route differences with simultaneous portable monitor readings and quantify when two routes are too close to distinguish.

[Source code](https://github.com/meranjith28/CleanAir-Routes-Live) · [Live planner](https://meranjith28.github.io/CleanAir-Routes-Live/)

## Buildathon work and credits

**Built by G. Ranjith**

Buildathon work included the deadline search, interactive departure comparison, guided replay, automated checks and a fix for the selected-route chart. Codex assisted with implementation, testing and documentation.

Reused components from [CleanAir Routes](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60) include the road graph, routing engine, air data integration, forecast and replay data, and city dashboard.
