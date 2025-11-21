import { Navigate, Outlet } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

/**
 * This component acts as a gatekeeper (guard) for admin routes.
 * It checks if the 'user' object has the 'is_admin' or 'is_owner' flag.
 *
 * @param {object} user - The authenticated user object from App.jsx state.
 */
const AdminRoute = ({ user , loading}) => {
  // 🔑 Check: Is the user logged in AND is the user an Admin OR an Owner?
  // We rely on the backend to set both flags correctly.

  if (loading) {
    return <LoadingSpinner />;
  }

  const isAdminOrOwner = user && (user.is_admin === true || user.is_owner === true);

  if (isAdminOrOwner) {
    // If they are Admin or Owner, render the page they requested (via <Outlet />)
    return <Outlet />;
  }

  // If they are not authorized, redirect them to the homepage.
  return <Navigate to="/" replace />;
};

export default AdminRoute;