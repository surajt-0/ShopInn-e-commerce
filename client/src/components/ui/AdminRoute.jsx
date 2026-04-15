import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function AdminRoute() {
  const { user, isAuthenticated, loading } = useSelector((s) => s.auth);
  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-4 border-brand border-t-transparent"></div></div>;
  return isAuthenticated && user?.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />;
}
