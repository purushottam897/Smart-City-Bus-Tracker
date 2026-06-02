import type { Bus, BusStop, Notification, Route } from '../types/transit';

export const city = {
  name: 'Vijayawada',
  center: [16.5062, 80.648] as [number, number],
  userLocation: [16.5088, 80.6415] as [number, number],
};

export const stops: BusStop[] = [
  { id: 'stop-1', name: 'Pandit Nehru Bus Station', area: 'Krishnalanka', location: [16.5079, 80.6267] },
  { id: 'stop-2', name: 'Benz Circle', area: 'MG Road', location: [16.5012, 80.6504] },
  { id: 'stop-3', name: 'Ramavarappadu Ring', area: 'Ramavarappadu', location: [16.5233, 80.6811] },
  { id: 'stop-4', name: 'Kanuru', area: 'Kanuru', location: [16.4868, 80.6867] },
  { id: 'stop-5', name: 'Bhavanipuram', area: 'Bhavanipuram', location: [16.5266, 80.6059] },
  { id: 'stop-6', name: 'Auto Nagar', area: 'Industrial Estate', location: [16.4951, 80.6849] },
  { id: 'stop-7', name: 'Governorpet', area: 'City Centre', location: [16.5155, 80.6328] },
  { id: 'stop-8', name: 'Poranki', area: 'Poranki', location: [16.4684, 80.7125] },
  { id: 'stop-9', name: 'Railway Station', area: 'Gandhi Nagar', location: [16.5193, 80.6305] },
  { id: 'stop-10', name: 'Gollapudi', area: 'Gollapudi', location: [16.5416, 80.5789] },
];

export const routes: Route[] = [
  {
    id: 'route-101',
    name: '101 PNBS - Kanuru',
    from: 'Pandit Nehru Bus Station',
    to: 'Kanuru',
    distanceKm: 12.4,
    durationMinutes: 38,
    fare: 25,
    frequencyMinutes: 12,
    stops: ['stop-1', 'stop-7', 'stop-2', 'stop-6', 'stop-4'],
    polyline: [[16.5079, 80.6267], [16.5155, 80.6328], [16.5012, 80.6504], [16.4951, 80.6849], [16.4868, 80.6867]],
  },
  {
    id: 'route-202',
    name: '202 Railway Station - Poranki',
    from: 'Railway Station',
    to: 'Poranki',
    distanceKm: 15.8,
    durationMinutes: 45,
    fare: 30,
    frequencyMinutes: 15,
    stops: ['stop-9', 'stop-7', 'stop-2', 'stop-4', 'stop-8'],
    polyline: [[16.5193, 80.6305], [16.5155, 80.6328], [16.5012, 80.6504], [16.4868, 80.6867], [16.4684, 80.7125]],
  },
  {
    id: 'route-303',
    name: '303 Gollapudi - Ramavarappadu',
    from: 'Gollapudi',
    to: 'Ramavarappadu Ring',
    distanceKm: 18.2,
    durationMinutes: 52,
    fare: 35,
    frequencyMinutes: 18,
    stops: ['stop-10', 'stop-5', 'stop-9', 'stop-2', 'stop-3'],
    polyline: [[16.5416, 80.5789], [16.5266, 80.6059], [16.5193, 80.6305], [16.5012, 80.6504], [16.5233, 80.6811]],
  },
];

export const buses: Bus[] = [
  { id: 'bus-1', number: 'AP 16 TB 4101', routeId: 'route-101', driver: 'Suresh Kumar', status: 'On time', occupancy: 62, etaMinutes: 4, location: [16.5071, 80.6407], speedKmph: 28 },
  { id: 'bus-2', number: 'AP 16 TB 2202', routeId: 'route-202', driver: 'Madhavi Rao', status: 'Arriving', occupancy: 48, etaMinutes: 2, location: [16.4929, 80.6722], speedKmph: 24 },
  { id: 'bus-3', number: 'AP 16 TB 3303', routeId: 'route-303', driver: 'Ravi Teja', status: 'Delayed', occupancy: 83, etaMinutes: 11, location: [16.5248, 80.6164], speedKmph: 18 },
  { id: 'bus-4', number: 'AP 16 TB 5404', routeId: 'route-101', driver: 'Anusha Devi', status: 'Crowded', occupancy: 91, etaMinutes: 8, location: [16.4966, 80.6812], speedKmph: 22 },
];

export const notifications: Notification[] = [
  { id: 'note-1', title: 'Route 303 delayed', body: 'Heavy traffic near Bhavanipuram. Expected delay: 10 minutes.', time: '5 min ago', type: 'delay', unread: true },
  { id: 'note-2', title: 'Route 101 frequency improved', body: 'Additional buses running from PNBS to Kanuru during peak hours.', time: '22 min ago', type: 'route', unread: true },
  { id: 'note-3', title: 'System update', body: 'Live tracking data refreshed for Vijayawada routes.', time: '1 hr ago', type: 'system', unread: false },
];
