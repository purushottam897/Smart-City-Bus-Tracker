export type LatLng = [number, number];

export type BusStatus = 'On time' | 'Delayed' | 'Crowded' | 'Arriving';

export interface Bus {
  id: string;
  number: string;
  routeId: string;
  driver: string;
  status: BusStatus;
  occupancy: number;
  etaMinutes: number;
  location: LatLng;
  speedKmph: number;
}

export interface BusStop {
  id: string;
  name: string;
  area: string;
  location: LatLng;
}

export interface Route {
  id: string;
  name: string;
  from: string;
  to: string;
  distanceKm: number;
  durationMinutes: number;
  fare: number;
  frequencyMinutes: number;
  stops: string[];
  polyline: LatLng[];
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'delay' | 'route' | 'system';
  unread: boolean;
}
