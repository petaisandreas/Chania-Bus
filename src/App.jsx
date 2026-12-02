import { useEffect, useState } from 'react';
import StopSearch from './components/StopSearch.jsx';
import LiveArrivals from './components/LiveArrivals.jsx';
import MapView from './components/MapView.jsx';
import { getStops } from './api/citybus.js';

const LANG = 'el';

export default function App() {
  const [stops, setStops] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    getStops(LANG)
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.data ?? [];
        setStops(list.filter((s) => s.latitude && s.longitude));
      })
      .catch((e) => setLoadError(e.message));
  }, []);

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Αστικό ΚΤΕΛ Χανίων</h1>
        <p className="subtitle">Ζωντανές αφίξεις / Live arrivals</p>
        {loadError && <p className="error">⚠ {loadError}</p>}
        <StopSearch stops={stops} selectedCode={selected?.code} onSelect={setSelected} />
        <LiveArrivals stop={selected} lang={LANG} />
      </aside>
      <main className="map-wrap">
        <MapView stops={stops} selectedStop={selected} onSelect={setSelected} lang={LANG} />
      </main>
    </div>
  );
}
