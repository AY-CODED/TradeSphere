import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RequireAuth = ({ requiredRole }) => {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status !== 'authenticated') {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
};

export default RequireAuth;
