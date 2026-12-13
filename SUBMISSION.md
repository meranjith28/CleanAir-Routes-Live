# CleanAir Routes Live | Which way, and when?

**Elevator pitch**

CleanAir Routes Live helps Chennai walkers and cyclists find a lower-exposure route and departure time that fits their arrival deadline.

## Inspiration

A citywide air reading leaves a commuter with a practical question. If I have to arrive on time, is a small detour enough, or would leaving later make a bigger difference?

## What it does

Pick two points in Chennai, choose walking or cycling, and adjust the arrival deadline. CleanAir Routes Live compares seven departures, marks late trips and explains the estimated dose difference against the shortest trip at the first departure.

## How we built it

We started with a commuter’s constraint. A route with lower pollution is only useful if it gets you there on time.

1. We set the shortest trip at the first departure as the baseline.
2. We calculated up to three routes per hour across a six-hour window. Each route gets an estimated dose based on the PM2.5 concentration, travel time and breathing rate for the selected activity.
3. We filtered out late arrivals and ranked the remaining options by estimated dose.
4. We connected the deadline slider to the map and departure chart so the user can see what changes as soon as they move it.

## What testing taught us

When we checked the route cards, we found that the chart could still show the balanced route after a user chose a different path. We gave each route its own timeline and added a check that its first dose matches the selected card. We also tested whether a more flexible deadline could ever make the best estimate worse.

## Interactive walkthrough

[Open the demo](https://cleanair-routes-live.bonnyreed36.chatgpt.site/?demo=1). Choose **Arrive by 19:39**. Only one departure fits. Its estimated dose is 81.66 µg against 84.08 µg for the shortest trip. Choose **Arrive by 22:39**. Four departures now fit and the 22:00 walk has the lowest estimate at 66.20 µg. Select an earlier bar to inspect the trade-off.

This 20 December 2025 replay illustrates a 21.3% estimated reduction for a flexible schedule. It excludes waiting exposure. The tests cover 48 route scenarios, 80 deadline cases and two invalid trips. Field measurements are still needed to validate street-level differences.

## Built with

JavaScript, Leaflet, Chart.js, OpenStreetMap, Open-Meteo CAMS, optional OpenAQ, Node.js and ChatGPT Codex.

## Next step

Compare predicted route differences with simultaneous portable monitor readings and quantify when two routes are too close to distinguish.

[Source code](https://github.com/meranjith28/CleanAir-Routes-Live) · [Live planner](https://cleanair-routes-live.bonnyreed36.chatgpt.site/)


## Buildathon work and credits

We built the deadline search, interactive departure comparison, guided replay and automated checks, and corrected the selected-route chart. Codex assisted with implementation, testing and documentation.

Reused components from [CleanAir Routes](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60) include the road graph, routing engine, air data integration, forecast and replay data, and city dashboard.
