import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';

// La garde des pages privées : avec un token on passe, sans token direction /login
export default function ProtectedRoute() {
  const token = useSelector((state) => state.auth.token);

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
