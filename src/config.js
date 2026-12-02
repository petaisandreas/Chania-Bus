// Central config. Values come from env (see .env.example) with safe fallbacks.
export const API_URL = import.meta.env.VITE_API_URL || 'https://rest.citybus.gr';
export const AGENCY_CODE = import.meta.env.VITE_AGENCY_CODE || '120';
export const TOKEN = import.meta.env.VITE_CITYBUS_TOKEN || '';

// UI / map defaults (from the official telematics page config).
export const THEME_COLOR = '#0985CB';
export const MAX_LIVE_DEPARTURE_MINUTES = 30;

// Chania bounding box → center for the initial map view.
export const MAP_BOUNDS = { latSW: 35.420491, lngSW: 23.696967, latNE: 35.685844, lngNE: 24.176245 };
export const MAP_CENTER = [
  (MAP_BOUNDS.latSW + MAP_BOUNDS.latNE) / 2,
  (MAP_BOUNDS.lngSW + MAP_BOUNDS.lngNE) / 2,
];
export const MAP_ZOOM = 13;

// How often to refresh live arrivals (ms).
export const LIVE_REFRESH_MS = 15000;
