import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

/**
 * Usage: <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>...</Route>
 * Must be nested inside ProtectedRoute (or check auth itself, as done below)
 * so unauthenticated users are redirected to login rather than a 403 page.
 */
const RoleBasedRoute = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleBasedRoute;
