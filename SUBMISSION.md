# CleanAir Routes Live | Which way, and when?

**Elevator pitch**

CleanAir Routes Live helps Chennai walkers and cyclists find a lower-exposure route and departure time that fits their arrival deadline.

## Inspiration

A citywide air reading leaves a commuter with a practical question. If I have to arrive on time, is a small detour enough, or would leaving later make a bigger difference?

## What it does

Pick two points in Chennai, choose walking or cycling, and adjust the arrival deadline. CleanAir Routes Live compares seven departures, marks late trips and explains the estimated dose difference against the shortest trip at the first departure.

## How I built it

I started with a commuter’s constraint. A route with lower pollution is only useful if it gets you there on time.

1. I set the shortest trip at the first departure as the baseline.
2. I compared three route choices at each hourly departure. The balanced and lowest-dose choices can share the same path. I used a city-wide PM2.5 estimate, adjusted by road type. Each route gets an estimated dose based on the PM2.5 concentration, travel time and breathing rate for the selected activity.
3. I filtered out late arrivals and ranked the remaining options by estimated dose.
4. I connected the deadline slider to the map and departure chart so the user can see what changes as soon as they move it.

## What testing taught me

When reviewing the route cards, I found that the chart could still show the balanced route after a user chose a different path. I grouped identical paths, gave each distinct route its own timeline and added a check that its first dose matches the selected card. I also tested whether a more flexible deadline could ever make the best estimate worse.

## Interactive walkthrough

[Open the demo](https://meranjith28.github.io/CleanAir-Routes-Live/?demo=1). Choose **Arrive by 19:39**. Only one departure fits. Its estimated dose is 81.66 µg against 84.08 µg for the shortest trip. Choose **Arrive by 22:39**. Four departures now fit and the 22:00 walk has the lowest estimate at 66.20 µg. Select an earlier bar to inspect the trade-off.

This 20 December 2025 replay illustrates a 21.3% estimated reduction for a flexible schedule. It excludes waiting exposure. The tests cover 48 route scenarios, 80 deadline cases and two invalid trips. These tests check planning logic only. They do not establish forecast or exposure accuracy. Field measurements are still needed to validate street-level differences.

## Built with

JavaScript, Leaflet, Chart.js, OpenStreetMap, Open-Meteo CAMS, optional OpenAQ, Node.js and ChatGPT Codex.

## Next step

Compare predicted route differences with simultaneous portable monitor readings and quantify when two routes are too close to distinguish.

[Source code](https://github.com/meranjith28/CleanAir-Routes-Live) · [Live planner](https://meranjith28.github.io/CleanAir-Routes-Live/)


## Buildathon work and credits

**Solo entrant — G. Ranjith**

I built the deadline search, interactive departure comparison, guided replay and automated checks, and corrected the selected-route chart. Codex assisted with implementation, testing and documentation.

Reused components from [CleanAir Routes](https://github.com/meranjith28/cleanair-routes/tree/6bc5905ff239039276305aa35d09a6bea4e3ee60) include the road graph, routing engine, air data integration, forecast and replay data, and city dashboard.
