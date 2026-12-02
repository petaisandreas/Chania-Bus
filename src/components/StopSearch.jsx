import { useMemo, useState } from 'react';

// Searchable stop picker. Filters the stop list by name or code.
export default function StopSearch({ stops, selectedCode, onSelect }) {
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return stops.slice(0, 50);
    return stops
      .filter(
        (s) =>
          s.name?.toLowerCase().includes(term) ||
          String(s.code).includes(term)
      )
      .slice(0, 50);
  }, [q, stops]);

  return (
    <div className="stop-search">
      <input
        type="search"
        placeholder="Αναζήτηση στάσης / Search stop…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <ul className="stop-list">
        {results.map((s) => (
          <li
            key={s.code}
            className={String(s.code) === String(selectedCode) ? 'active' : ''}
            onClick={() => onSelect(s)}
          >
            <span className="stop-name">{s.name}</span>
            <span className="stop-code">#{s.code}</span>
          </li>
        ))}
        {results.length === 0 && <li className="muted">Καμία στάση / No stops</li>}
      </ul>
    </div>
  );
}
