import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoutes from './pages/AdminRoutes';
import AdminBuses from './pages/AdminBuses';
import AdminStops from './pages/AdminStops';
import AdminFeedback from './pages/AdminFeedback';
import AdminSchedules from './pages/AdminSchedules';
import Dashboard from './pages/Dashboard';
import Favorites from './pages/Favorites';
import LandingPage from './pages/LandingPage';
import LiveTracking from './pages/LiveTracking';
import NearbyBuses from './pages/NearbyBuses';
import Notifications from './pages/Notifications';
import RouteDetails from './pages/RouteDetails';
import SearchBus from './pages/SearchBus';
import SearchResults from './pages/SearchResults';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLogin from './pages/AdminLogin';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<SearchBus />} />
        <Route path="/search/results" element={<SearchResults />} />
        <Route path="/tracking" element={<LiveTracking />} />
        <Route path="/routes/:routeId" element={<RouteDetails />} />
        <Route path="/nearby" element={<NearbyBuses />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="routes" element={<AdminRoutes />} />
        <Route path="buses" element={<AdminBuses />} />
        <Route path="stops" element={<AdminStops />} />
        <Route path="feedback" element={<AdminFeedback />} />
        <Route path="schedules" element={<AdminSchedules />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
