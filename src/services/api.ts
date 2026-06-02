import axios, { type AxiosResponse } from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:8081/api/v1',
  timeout: 8000,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const handleResponse = <T>(response: AxiosResponse<T>) => response.data;

export const transitApi = {
  client,
  login: (email: string, password: string) =>
    client.post('/auth/login', { email, password }).then(handleResponse),
  register: (name: string, email: string, password: string) =>
    client.post('/auth/register', { name, email, password }).then(handleResponse),
  getDashboard: () => client.get('/analytics/dashboard').then(handleResponse),
  getRouteDetails: (routeId: string) => client.get(`/routes/${routeId}`).then(handleResponse),
  getRoutes: (city = 'Vijayawada', limit = 100) => client.get('/routes', { params: { city, limit } }).then(handleResponse),
  searchRoutes: (query: string) => client.get('/routes/search', { params: { query, city: 'Vijayawada' } }).then(handleResponse),
  getLiveLocations: () => client.get('/tracking/live').then(handleResponse),
  submitFeedback: (payload: { name: string; email: string; routeId?: number; message: string }) =>
    client.post('/feedback', payload).then(handleResponse),
  getAdminRoutes: () => client.get('/admin/routes').then(handleResponse),
  createAdminRoute: (payload: any) => client.post('/admin/routes', payload).then(handleResponse),
  updateAdminRoute: (id: string | number, payload: any) => client.put(`/admin/routes/${id}`, payload).then(handleResponse),
  deleteAdminRoute: (id: string | number) => client.delete(`/admin/routes/${id}`).then(() => null),
  getAdminBuses: () => client.get('/admin/buses').then(handleResponse),
  getBuses: () => client.get('/buses').then(handleResponse),
  createAdminBus: (payload: any) => client.post('/admin/buses', payload).then(handleResponse),
  updateAdminBus: (id: string | number, payload: any) => client.put(`/admin/buses/${id}`, payload).then(handleResponse),
  deleteAdminBus: (id: string | number) => client.delete(`/admin/buses/${id}`).then(() => null),
  getAdminStops: () => client.get('/admin/stops').then(handleResponse),
  createAdminStop: (payload: any) => client.post('/admin/stops', payload).then(handleResponse),
  updateAdminStop: (id: string | number, payload: any) => client.put(`/admin/stops/${id}`, payload).then(handleResponse),
  deleteAdminStop: (id: string | number) => client.delete(`/admin/stops/${id}`).then(() => null),
  getAdminFeedback: () => client.get('/feedback').then(handleResponse),
  updateAdminSchedule: (routeId: string | number, payload: any) => client.put(`/admin/schedules/${routeId}`, payload).then(handleResponse),
};
