import { MapContainer, TileLayer, CircleMarker, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';
import { MAP_CENTER, MAP_ZOOM, THEME_COLOR } from '../config.js';
import { useLiveArrivals } from '../hooks/useLiveArrivals.js';

// Simple divIcon for live buses, tinted by line color.
function busIcon(color) {
  return L.divIcon({
    className: 'bus-marker',
    html: `<span style="background:${color || THEME_COLOR}"></span>`,
    iconSize: [18, 18],
  });
}

function Recenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 15);
  }, [position, map]);
  return null;
}

export default function MapView({ stops, selectedStop, onSelect, lang = 'el' }) {
  const { vehicles } = useLiveArrivals(selectedStop?.code, lang);
  const selPos = selectedStop ? [selectedStop.latitude, selectedStop.longitude] : null;

  return (
    <MapContainer center={MAP_CENTER} zoom={MAP_ZOOM} className="map">
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {stops.map((s) => (
        <CircleMarker
          key={s.code}
          center={[s.latitude, s.longitude]}
          radius={String(s.code) === String(selectedStop?.code) ? 8 : 5}
          pathOptions={{
            color: THEME_COLOR,
            fillColor: String(s.code) === String(selectedStop?.code) ? THEME_COLOR : '#fff',
            fillOpacity: 1,
          }}
          eventHandlers={{ click: () => onSelect(s) }}
        >
          <Popup>{s.name} (#{s.code})</Popup>
        </CircleMarker>
      ))}

      {vehicles.map((v) =>
        v.latitude && v.longitude ? (
          <Marker key={v.vehicleCode} position={[v.latitude, v.longitude]} icon={busIcon(v.lineColor)}>
            <Popup>
              {v.lineCode} — {v.routeName}
            </Popup>
          </Marker>
        ) : null
      )}

      <Recenter position={selPos} />
    </MapContainer>
  );
}
