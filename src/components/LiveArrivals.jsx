import { useLiveArrivals } from '../hooks/useLiveArrivals.js';

function departureLabel(v) {
  if (v.departureMins === 0 && v.departureSeconds <= 30) return 'τώρα / now';
  const mins = v.departureMins + 1;
  return `${mins}′`;
}

// Live arrivals panel for the selected stop.
export default function LiveArrivals({ stop, lang = 'el' }) {
  const { vehicles, status, error, refresh } = useLiveArrivals(stop?.code, lang);

  if (!stop) return <div className="arrivals empty">Διάλεξε στάση / Pick a stop</div>;

  return (
    <div className="arrivals">
      <header>
        <h2>{stop.name}</h2>
        <button onClick={refresh} title="Refresh">↻</button>
      </header>

      {status === 'error' && <p className="error">⚠ {error}</p>}
      {status === 'loading' && vehicles.length === 0 && <p className="muted">Φόρτωση…</p>}
      {status === 'ok' && vehicles.length === 0 && (
        <p className="muted">Καμία άφιξη τα επόμενα λεπτά / No arrivals soon</p>
      )}

      <ul>
        {vehicles.map((v) => (
          <li key={v.vehicleCode} className="arrival">
            <span className="badge" style={{ background: v.lineColor || '#0985CB' }}>
              {v.lineCode}
            </span>
            <span className="route">{v.routeName}</span>
            <span
              className={
                'eta' +
                (v.departureMins === 0 && v.departureSeconds <= 30 ? ' blink' : '')
              }
            >
              {departureLabel(v)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
