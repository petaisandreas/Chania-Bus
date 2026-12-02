# Chania buses — telematics API reference

The official live-arrivals ("τηλεματική") page on `chaniabus.gr` is an `<iframe>`
to the **Citybus** vendor platform at `chania.citybus.gr`, which in turn calls a
JSON REST API at **`https://rest.citybus.gr`**.

This document records what was observed from the **public** page source so we can
build a replacement frontend. It is not official documentation.

## Basics

- **Base URL:** `https://rest.citybus.gr`
- **Agency code (Chania urban):** `120`
- **Auth:** every request sends `Authorization: Bearer <token>`.
- **Languages:** `el` and `en` path segment.

> ⚠️ **Token.** The official page embeds a hard-coded JWT that is *not ours* and
> carries a short `exp`. Do not reuse it. Request your own token from the operator
> / Citybus (see `operator-email.md`) and set it in `VITE_CITYBUS_TOKEN`.

## Endpoints

| Purpose | Method | Path |
|---|---|---|
| All stops | GET | `/api/v1/{lang}/120/stops` |
| All lines | GET | `/api/v1/{lang}/120/lines` |
| Live arrivals at a stop | GET | `/api/v1/{lang}/120/stops/live/{stopCode}` |
| Route stop sequence | GET | `/api/v1/{lang}/120/routes/{routeCode}/sequence` |
| Line geometry (polyline) | GET | `/api/v1/120/lines/{lineCode}/points` |
| Scheduled trips at a stop | GET | `/api/v1/{lang}/120/trips/stop/{stopCode}/day/{day}` |

## Observed response fields

Field names below are taken from how the official JS consumes the responses;
confirm exact shapes against live responses once a token is available.

- **stop:** `code`, `name`, `latitude`, `longitude`, `linescsv`, `routescsv`,
  `lineslist`, `lineCodes`, `routeCodes`
- **line:** `code`, `name`, `color`, `routes`, `polylineid`
- **live arrivals:** `{ vehicles: [ ... ] }`, each vehicle:
  `vehicleCode`, `lineCode`, `routeCode`, `routeName`, `lineColor`,
  `latitude`, `longitude`, `departureMins`, `departureSeconds`

## UI constants from the official page

- Theme color: `#0985CB`
- `maxLiveDepartureMinutes`: 30 (arrivals beyond ~30 min are not shown)
- Map bounds: SW `35.420491, 23.696967` → NE `35.685844, 24.176245`
- "Now" threshold: `departureMins === 0 && departureSeconds <= 30`
