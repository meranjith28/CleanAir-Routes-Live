# AirWindow | Which way, and when?

**Elevator pitch**

AirWindow helps Chennai walkers and cyclists find a lower-exposure route and departure time that fits their arrival deadline.

## Inspiration

A citywide air reading leaves a commuter with a practical question. If I have to arrive on time, is a small detour enough, or would leaving later make a bigger difference?

## What it does

Pick two points in Chennai, choose walking or cycling, and adjust the arrival deadline. AirWindow compares seven departures, marks late trips and explains the estimated dose difference against the shortest trip at the first departure.

## How it works

The browser searches an OpenStreetMap road graph using travel time and estimated PM2.5 dose. For each departure, it evaluates shortest, minimum-dose and compromise paths. The deadline filter keeps trips that fit and ranks them by estimated exposure. A bundled forecast makes the demonstration repeatable.

## What changed after testing

We found that switching routes could leave the departure chart tied to the balanced path. We gave each route its own timeline and added checks that the plotted starting dose matches the route card. Then we added the arrival constraint so an attractive forecast cannot win if the trip arrives late.

## Interactive walkthrough

[Open the demo](https://airwindow-chennai.bonnyreed36.chatgpt.site/?demo=1). Choose **Arrive by 19:39**. Only one departure fits. Its estimated dose is 81.66 µg against 84.08 µg for the shortest trip. Choose **Arrive by 22:39**. Four departures now fit and the 22:00 walk has the lowest estimate at 66.20 µg. Select an earlier bar to inspect the trade-off.

This 20 December 2025 replay illustrates a 21.3% estimated reduction for a flexible schedule. It excludes waiting exposure. The tests cover 48 route scenarios, 80 deadline cases and two invalid trips. Field measurements are still needed to validate street-level differences.

## Built with

JavaScript, Leaflet, Chart.js, OpenStreetMap, Open-Meteo CAMS, optional OpenAQ, Node.js and ChatGPT Codex.

## Contributions and reuse

The buildathon edition adds the deadline search, interactive comparison, guided replay, selected-route chart correction and automated checks. It adapts the [existing CleanAir Routes prototype](https://github.com/meranjith28/cleanair-routes) for road data, routing, forecasts and the city dashboard. Codex assisted with implementation, testing and documentation.

## Next step

Compare predicted route differences with simultaneous portable monitor readings and quantify when two routes are too close to distinguish.

[Source code](https://github.com/meranjith28/CleanAir-Routes-Live) · [Live planner](https://airwindow-chennai.bonnyreed36.chatgpt.site/)
