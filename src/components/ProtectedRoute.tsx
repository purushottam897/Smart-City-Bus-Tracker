import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

interface ProtectedRouteProps {
  children: ReactNode;
  role?: 'ADMIN' | 'USER';
}

export default function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const auth = useAppSelector((state) => state.auth);
  const location = useLocation();

  if (!auth.token || !auth.user) {
    return <Navigate to={role === 'ADMIN' ? '/admin/login' : '/login'} replace state={{ from: location }} />;
  }

  if (role && auth.user.role !== role) {
    return <Navigate to={auth.user.role === 'ADMIN' ? '/admin/dashboard' : '/dashboard'} replace />;
  }

  return <>{children}</>;
}
