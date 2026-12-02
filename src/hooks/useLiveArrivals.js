import { useEffect, useRef, useState, useCallback } from 'react';
import { getLiveArrivals } from '../api/citybus.js';
import { LIVE_REFRESH_MS } from '../config.js';

// Polls live arrivals for a stop and keeps them sorted by soonest departure.
export function useLiveArrivals(stopCode, lang = 'el') {
  const [vehicles, setVehicles] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | ok | error
  const [error, setError] = useState(null);
  const timer = useRef(null);

  const load = useCallback(async () => {
    if (!stopCode) return;
    setStatus((s) => (s === 'ok' ? 'ok' : 'loading'));
    try {
      const data = await getLiveArrivals(stopCode, lang);
      const list = (data?.vehicles ?? []).slice().sort(
        (a, b) =>
          a.departureMins - b.departureMins ||
          a.departureSeconds - b.departureSeconds
      );
      setVehicles(list);
      setStatus('ok');
      setError(null);
    } catch (e) {
      setError(e.message);
      setStatus('error');
    }
  }, [stopCode, lang]);

  useEffect(() => {
    if (!stopCode) {
      setVehicles([]);
      setStatus('idle');
      return;
    }
    load();
    timer.current = setInterval(load, LIVE_REFRESH_MS);
    return () => clearInterval(timer.current);
  }, [stopCode, load]);

  return { vehicles, status, error, refresh: load };
}
