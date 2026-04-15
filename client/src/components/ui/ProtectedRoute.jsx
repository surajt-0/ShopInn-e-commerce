// ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useSelector((s) => s.auth);
  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-4 border-brand border-t-transparent"></div></div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
