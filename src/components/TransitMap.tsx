import L from 'leaflet';
import { Layers, Maximize2, Navigation } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import { buses, city, routes, stops } from '../data/mockData';

const busIcon = L.divIcon({
  className: '',
  html: '<div class="map-marker bus-marker">BUS</div>',
  iconSize: [34, 34],
});

const userIcon = L.divIcon({
  className: '',
  html: '<div class="map-marker user-marker">YOU</div>',
  iconSize: [34, 34],
});

interface TransitMapProps {
  routeId?: string;
  compact?: boolean;
}

export default function TransitMap({ routeId, compact = false }: TransitMapProps) {
  const [tick, setTick] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const visibleRoutes = routeId ? routes.filter((route) => route.id === routeId) : routes;
  const visibleStopIds = new Set(visibleRoutes.flatMap((route) => route.stops));
  const visibleBuses = buses.filter((bus) => !routeId || bus.routeId === routeId);

  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 2600);
    return () => window.clearInterval(timer);
  }, []);

  const animatedBuses = useMemo(
    () =>
      visibleBuses.map((bus, index) => ({
        ...bus,
        location: [
          bus.location[0] + Math.sin((tick + index) / 3) * 0.0012,
          bus.location[1] + Math.cos((tick + index) / 3) * 0.0012,
        ] as [number, number],
      })),
    [tick, visibleBuses],
  );

  const activeBus = animatedBuses[0];
  const mapHeight = compact ? 'h-[440px]' : 'h-[620px]';

  return (
    <div className={`${fullscreen ? 'fixed inset-4 z-[80] h-auto' : mapHeight} relative overflow-hidden rounded-[28px] bg-slate-100 shadow-glass`}>
      <MapContainer center={city.center} zoom={13} scrollWheelZoom zoomControl className="z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {visibleRoutes.map((route, index) => (
          <Polyline
            key={route.id}
            positions={route.polyline}
            pathOptions={{ color: ['#2563EB', '#06B6D4', '#10B981'][index % 3], weight: 7, opacity: 0.92, lineCap: 'round', lineJoin: 'round' }}
          />
        ))}
        {stops.filter((stop) => visibleStopIds.has(stop.id)).map((stop) => (
          <CircleMarker key={stop.id} center={stop.location} radius={7} pathOptions={{ color: '#2563EB', fillColor: '#ffffff', fillOpacity: 1, weight: 3 }}>
            <Popup>
              <strong>{stop.name}</strong>
              <br />
              {stop.area}
            </Popup>
          </CircleMarker>
        ))}
        {animatedBuses.map((bus) => (
          <Marker key={bus.id} position={bus.location} icon={busIcon}>
            <Popup>
              <strong>{bus.number}</strong>
              <br />
              ETA {bus.etaMinutes} min, {bus.status}
            </Popup>
          </Marker>
        ))}
        <Marker position={city.userLocation} icon={userIcon}>
          <Popup>Your approximate location in Vijayawada</Popup>
        </Marker>
      </MapContainer>

      <div className="pointer-events-none absolute left-4 top-4 z-[500] flex flex-wrap gap-3">
        <div className="glass-panel rounded-2xl px-4 py-3">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-600"><Layers size={14} /> Clear road map</p>
          <p className="mt-1 text-sm font-extrabold text-ink">Clean streets + active routes</p>
        </div>
        <div className="glass-panel rounded-2xl px-4 py-3">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400">Accuracy</p>
          <p className="mt-1 text-sm font-extrabold text-ink">98% tracking signal</p>
        </div>
      </div>

      {activeBus && (
        <div className="glass-panel absolute bottom-4 left-4 z-[500] max-w-xs rounded-3xl p-4">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-success"><Navigation size={14} /> Moving now</p>
          <h3 className="mt-2 font-display text-xl font-black text-ink">{activeBus.number}</h3>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-2xl bg-white/75 p-2"><strong>{activeBus.etaMinutes}</strong><br />min</div>
            <div className="rounded-2xl bg-white/75 p-2"><strong>{activeBus.speedKmph}</strong><br />kmph</div>
            <div className="rounded-2xl bg-white/75 p-2"><strong>{activeBus.occupancy}%</strong><br />full</div>
          </div>
        </div>
      )}

      <button
        onClick={() => setFullscreen((value) => !value)}
        className="absolute right-4 top-4 z-[500] grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-ink shadow-glass backdrop-blur transition hover:scale-105"
        aria-label="Toggle fullscreen map"
      >
        <Maximize2 size={19} />
      </button>
    </div>
  );
}
