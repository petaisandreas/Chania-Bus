// Thin client for the Citybus telematics REST API used by Chania urban buses.
//
// Endpoints reverse-engineered from the official public telematics page
// (chania.citybus.gr). Full reference: docs/API.md.
//
// Every call needs an Authorization: Bearer <token> header. Supply YOUR OWN
// token via VITE_CITYBUS_TOKEN — do not reuse the operator's embedded token.
import { API_URL, AGENCY_CODE, TOKEN } from '../config.js';

async function req(path) {
  if (!TOKEN) {
    throw new Error(
      'No API token set. Add VITE_CITYBUS_TOKEN to .env.local (see docs/operator-email.md to request one).'
    );
  }
  const res = await fetch(`${API_URL}/api/v1/${path}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  if (!res.ok) {
    throw new Error(`Citybus API ${res.status} ${res.statusText} for /${path}`);
  }
  return res.json();
}

// List of all stops: [{ code, name, latitude, longitude, linescsv, routescsv, lineslist, lineCodes, routeCodes }]
export const getStops = (lang = 'el') => req(`${lang}/${AGENCY_CODE}/stops`);

// List of all lines: [{ code, name, color, routes, polylineid }]
export const getLines = (lang = 'el') => req(`${lang}/${AGENCY_CODE}/lines`);

// Live arrivals at a stop: { vehicles: [{ vehicleCode, lineCode, routeCode, routeName,
//   lineColor, latitude, longitude, departureMins, departureSeconds }] }
export const getLiveArrivals = (stopCode, lang = 'el') =>
  req(`${lang}/${AGENCY_CODE}/stops/live/${stopCode}`);

// Ordered stop sequence of a route.
export const getRouteSequence = (routeCode, lang = 'el') =>
  req(`${lang}/${AGENCY_CODE}/routes/${routeCode}/sequence`);

// Geometry (polyline points) for a line, for drawing it on the map.
export const getLinePoints = (lineCode) => req(`${AGENCY_CODE}/lines/${lineCode}/points`);

// Scheduled trips calling at a stop for a given day (0=Mon ... per operator convention).
export const getStopTrips = (stopCode, day, lang = 'el') =>
  req(`${lang}/${AGENCY_CODE}/trips/stop/${stopCode}/day/${day}`);
